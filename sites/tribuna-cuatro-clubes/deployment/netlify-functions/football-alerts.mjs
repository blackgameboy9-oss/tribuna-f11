export default async () => {
  const secret = process.env.TRIBUNA_TICK_SECRET;
  if (!secret) throw new Error('Falta la configuración del emisor de avisos.');
  const response = await fetch('https://tribuna-cuatro-clubes.valenjsja.chatgpt.site/api/notifications/tick', {
    method: 'POST',
    headers: { Authorization: `Bearer ${secret}` },
    signal: AbortSignal.timeout(26000),
  });
  if (!response.ok) throw new Error(`La consulta de avisos respondió ${response.status}`);
  const result = await response.json();
  console.log(JSON.stringify({checked:result.checked||0,queued:result.queued||0,sent:result.sent||0,skipped:!!result.skipped}));
};
export const config = { schedule: '* * * * *' };
