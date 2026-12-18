import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/app.js';
import { toISODate } from '../public/js/lib/date.js';

test('register, record a day, and keep drivers separate', async (t) => {
  const server = createApp(':memory:').listen(0);
  t.after(() => server.close());
  const base = `http://localhost:${server.address().port}/api`;

  const client = () => {
    let cookie = '';
    return async (path, method = 'GET', body) => {
      const res = await fetch(base + path, {
        method,
        headers: { cookie, 'Content-Type': 'application/json' },
        body: body && JSON.stringify(body),
      });
      cookie = res.headers.get('set-cookie')?.split(';')[0] ?? cookie;
      return { status: res.status, data: res.status === 204 ? null : await res.json() };
    };
  };

  const juan = client();
  const pedro = client();
  const account = { username: 'juan', password: 'password123', driverType: 'renter' };

  assert.equal((await juan('/days')).status, 401);
  assert.equal((await juan('/register', 'POST', account)).status, 201);
  assert.equal((await pedro('/register', 'POST', account)).status, 409);
  await pedro('/register', 'POST', { ...account, username: 'pedro' });

  const { data: day } = await juan('/days', 'POST', { date: toISODate(), boundary: 200 });
  assert.equal((await juan('/days', 'POST', { date: toISODate() })).status, 409);
  await juan(`/days/${day.id}/entries`, 'POST', { type: 'fare', amount: 500 });
  assert.equal((await juan(`/days/${day.id}/entries`, 'POST', { type: 'fare', amount: -5 })).status, 400);
  assert.equal((await juan('/summary')).data.net, 300);

  assert.equal((await pedro(`/days/${day.id}`, 'DELETE')).status, 404);
  assert.deepEqual((await pedro('/days')).data, []);

  await juan(`/days/${day.id}`, 'PATCH', { closed: true });
  assert.equal((await juan(`/days/${day.id}/entries`, 'POST', { type: 'fare', amount: 20 })).status, 409);

  await juan('/logout', 'POST');
  assert.equal((await juan('/me')).status, 401);
  assert.equal((await juan('/login', 'POST', { username: 'juan', password: 'wrong' })).status, 401);
  assert.equal((await juan('/login', 'POST', account)).status, 200);

  const updatedSettings = {
    username: 'juan_driver',
    driverType: 'renter',
    boundary: 200,
    goal: 500,
  };
  const updated = await juan('/settings', 'PUT', updatedSettings);
  assert.equal(updated.status, 200);
  assert.equal(updated.data.username, 'juan_driver');
  assert.equal((await juan('/me')).data.username, 'juan_driver');
  assert.equal((await juan('/settings', 'PUT', {
    ...updatedSettings,
    username: 'Pedro',
  })).status, 409);
  assert.equal((await juan('/settings', 'PUT', {
    ...updatedSettings,
    username: 'x',
  })).status, 400);
});
