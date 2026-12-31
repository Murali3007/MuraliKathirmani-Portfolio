import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.mjs';

const env = {
  RESEND_API_KEY: 'mock', RESEND_FROM: 'sender@example.org',
  CONTACT_LIMIT: {limit: async () => ({success: true})},
};
const form = {name: 'Test', email: 'visitor@example.org', reason: 'Collaboration'};
function send(data, overrides = {}, config = env) {
  return worker.fetch(new Request('https://example.org/contact', {
    method: 'POST',
    headers: {Origin: 'https://murali3007.github.io', 'Content-Type': 'application/json',
      'CF-Connecting-IP': '192.0.2.1', ...overrides},
    body: JSON.stringify(data),
  }), config);
}

test('rejects invalid input and limits traffic before delivery', async t => {
  const api = t.mock.method(globalThis, 'fetch', async () => Response.error());
  for (const invalid of [{email: 'a@b.com,c@d.com'}, {name: ' '}, {message: 'a'.repeat(601)},
    {reason: 'other'}, {reason: 'Other'}, {reason: 'Other', customReason: '   '},
    {reason: 'Other', customReason: 'test\nnext'}, {mobile: 'abc'}, {website: 'bot'}]) {
    assert.equal((await send({...form, ...invalid})).status, 400);
  }
  assert.equal((await send(form, {Origin: 'https://example.org'})).status, 403);
  assert.equal((await send(form, {}, {})).status, 503);
  assert.equal((await send(form, {}, {...env, CONTACT_LIMIT: {limit: async () => ({success: false})}})).status, 429);
  assert.equal(api.mock.callCount(), 0);
});

test('sends only to the owner with visitor Reply-To and handles provider failures', async t => {
  const api = t.mock.method(globalThis, 'fetch', async () => Response.json({id: 'test'}));
  for (const reason of ['Collaboration', 'Work opportunity', 'Building community']) {
    assert.equal((await send({...form, reason, to: 'other@example.org'})).status, 204);
    const [url, options] = api.mock.calls.at(-1).arguments;
    assert.equal(url, 'https://api.resend.com/emails');
    const body = JSON.parse(options.body);
    assert.deepEqual(body.to, ['murali.kathirmani@gmail.com']);
    assert.equal(body.reply_to, form.email);
    assert.equal(body.subject, 'Portfolio: ' + reason);
  }
  const custom = {...form, reason: 'Other', customReason: 'Mentoring', message: 'Can we talk?'};
  assert.equal((await send(custom)).status, 204);
  const payload = JSON.parse(api.mock.calls.at(-1).arguments[1].body);
  assert.equal(payload.subject, 'Portfolio: Other');
  assert.ok(payload.text.includes('Reason: Mentoring'));
  assert.ok(payload.text.includes('Message:\nCan we talk?'));
  api.mock.mockImplementation(async () => Response.error());
  assert.equal((await send(form)).status, 502);
});
