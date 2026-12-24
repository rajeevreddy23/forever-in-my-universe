// Temporary: runs one throwaway proposal through the real storage, then deletes it.
import { randomBytes, createHash } from 'node:crypto';
import * as content from './content.mjs';
import * as media from './media.mjs';
export async function GET() {
  const E = randomBytes(24).toString('base64url'), V = createHash('sha256').update(`view:${E}`).digest('base64url').slice(0, 27), log = [], u = 'http://x/api/', call = async (n, r) => { const t = Date.now(), a = await r, b = a.headers.get('content-type')?.includes('json') ? await a.json() : (await a.arrayBuffer()).byteLength; log.push([n, a.status, typeof b === 'number' ? b : b.error ?? b.rev ?? '', `${Date.now() - t} ms`]); return b; };
  const save = (c, rev) => content.PUT(new Request(`${u}content`, { method: 'PUT', headers: { 'x-edit': E, 'x-real-ip': 'check' }, body: JSON.stringify({ rev, content: c }) }));
  try {
    await call('create', save({ her: 'A' }, 0)); const { id } = await call('upload', media.POST(new Request(`${u}media`, { method: 'POST', headers: { 'x-edit': E, 'content-type': 'image/jpeg' }, body: new Uint8Array(200000) })));
    await call('save photo', save({ her: 'B', memories: [{ title: 't', caption: 'c', photo: id }] }, 1)); const r = await call('read', content.GET(new Request(`${u}content`, { headers: { 'x-view': V } }))); log.push(['fresh words', r.content?.her === 'B' && r.content.memories[0].photo === id]);
    await call('photo', media.GET(new Request(`${u}media?p=${r.id}&id=${id}`))); await call('viewer save', content.PUT(new Request(`${u}content`, { method: 'PUT', headers: { 'x-view': V }, body: '{}' })));
  } catch (e) { log.push(['threw', e.message]); }
  await call('delete', content.DELETE(new Request(`${u}content`, { method: 'DELETE', headers: { 'x-edit': E } }))); const g = await call('after', content.GET(new Request(`${u}content`, { headers: { 'x-view': V } }))); log.push(['gone', g.content === null]);
  return Response.json(log);
}
