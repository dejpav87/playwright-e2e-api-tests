export const toolshopApi = 'https://api.practicesoftwaretesting.com';

export const password = 'Str0ng!Pass#2026';

export function newUser() {
  const id = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    first_name: 'Test',
    last_name: 'User',
    dob: '1990-01-01',
    phone: '0612345678',
    email: `pw.${id}@example.com`,
    password,
    address: {
      street: 'Main 1',
      city: 'Belgrade',
      state: 'Serbia',
      country: 'RS',
      postal_code: '11000',
    },
  };
}
