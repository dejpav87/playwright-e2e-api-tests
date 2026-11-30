import { test, expect } from '../fixtures';
import { newUser } from '../../../data/toolshop';

test('registered user can log in and read their profile', async ({ request, user }) => {
  const response = await request.get('/users/me', { headers: { Authorization: `Bearer ${user.token}` } });
  expect(response.status()).toBe(200);

  const profile = await response.json();
  expect(profile).toMatchObject({ email: user.email, first_name: user.first_name, last_name: user.last_name });
  expect(profile).not.toHaveProperty('password');
});

test('registration response does not expose the password', async ({ request }) => {
  const response = await request.post('/users/register', { data: newUser() });
  expect(response.status()).toBe(201);
  expect(await response.json()).not.toHaveProperty('password');
});

test('registration rejects an existing email', async ({ request, user }) => {
  const response = await request.post('/users/register', { data: { ...newUser(), email: user.email } });
  expect(response.status()).toBe(409);
  expect((await response.json()).email).toContain('A customer with this email address already exists.');
});

test('registration requires name and password', async ({ request }) => {
  const response = await request.post('/users/register', { data: { email: newUser().email } });
  expect(response.status()).toBe(422);
  expect(await response.json()).toMatchObject({
    first_name: ['The first name field is required.'],
    last_name: ['The last name field is required.'],
    password: ['The password field is required.'],
  });
});

test('login with wrong password is rejected', async ({ request, user }) => {
  const response = await request.post('/users/login', { data: { email: user.email, password: 'wrong' } });
  expect(response.status()).toBe(401);
});

test('profile requires a token', async ({ request }) => {
  const response = await request.get('/users/me');
  expect(response.status()).toBe(401);
});
