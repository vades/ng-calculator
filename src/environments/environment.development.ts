export const environment = {
  production: true,
  appName: 'NG Calculator',
  copyright: 'Martin Vach',
  users: [
    {
      name: 'admin',
      password: '123',
      role: 'admin', // Authorized to access /calculator
    },
    {
      name: 'user',
      password: '123',
      role: 'user', // Not authorized to access /calculator
    },
  ],
};
