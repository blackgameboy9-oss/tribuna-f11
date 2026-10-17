import assert from 'node:assert/strict';
import {loadTS} from './test-module.mjs';
const {parseFeed}=await loadTS('lib/news.ts');
const article=media=>`<rss><channel><item><title>Barcelona: novedades</title><link>https://example.com/noticia</link>${media}</item></channel></rss>`;
const feed={source:'AS',url:'https://example.com/rss'};
const image=media=>parseFeed(article(media),feed)[0].image;

assert.equal(image('<media:content url="https://example.com/video.mp4" type="video/mp4"><media:thumbnail url="https://example.com/foto.jpg"/></media:content>'),'https://example.com/foto.jpg');
assert.equal(image('<media:content url="https://example.com/video.mp4" medium="video"/>'),undefined);
assert.equal(image('<enclosure url="https://example.com/audio.mp3" type="audio/mpeg"/>'),undefined);
assert.equal(image('<enclosure url="https://example.com/photo" type="image/jpeg"/>'),'https://example.com/photo');
assert.equal(image('<media:content url="https://example.com/photo.png?a=1&amp;b=2" medium="image"/>'),'https://example.com/photo.png?a=1&b=2');
assert.equal(image('<media:thumbnail url="javascript:alert(1)"/><img src="https://example.com/fallback.webp"/>'),'https://example.com/fallback.webp');
assert.equal(image('<media:thumbnail url="https://example.com/bad.mp4"/><media:thumbnail url="https://example.com/good.jpg"/>'),'https://example.com/good.jpg');
assert.equal(image(''),undefined);
console.log('News parser: 8 checks passed (video thumbnails, images, invalid media and URLs).');
