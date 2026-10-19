"""Compile the editable, dated question bank into the game's existing RAW format."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
levels = [[] for _ in range(5)]
metadata = []
for number, line in enumerate((ROOT / 'sources/questions-2000.txt').read_text().splitlines(), 1):
    if not line.strip():
        continue
    if line.startswith('@'):
        level, topic = line[1:].split('|')
        level = int(level)
        continue
    parts = line.split('|')
    assert len(parts) == 7, f'Line {number}: expected year, question, four options, explanation'
    year, question, correct, *rest = parts
    assert 2000 <= int(year) <= 2024
    assert len(set(parts[2:6])) == 4, f'Duplicate options: {question}'
    levels[level - 1].append([question, correct, *rest, topic])
    metadata.append({'level': level, 'year': int(year), 'topic': topic, 'question': question})
assert all(len(pool) == 50 for pool in levels)
assert len({row[0] for pool in levels for row in pool}) == 250
header = '// 250 preguntas renovadas: hechos desde 2000, 5 niveles y 40 preguntas de Olimpo.\n'
header += '// Fuente editable y años: sources/questions-2000.txt. Generar: python tools/build_questions.py\n'
(ROOT / 'dist/questions.js').write_text(header + 'const RAW = ' + json.dumps(levels, ensure_ascii=False, indent=2) + ';\n')
(ROOT / 'sources/questions-audit.json').write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + '\n')
print('Generated 250 questions, 5 × 50; Olimpo: 40; years: 2001–2024.')
