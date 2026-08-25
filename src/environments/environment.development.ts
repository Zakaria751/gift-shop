export const environment = {
  production: false,
  // Product & category data
  productsApiBaseUrl: 'https://fakestoreapi.com',
  // Auth (register/login) — JSONPlaceholder is used to simulate a REST
  // register/login round trip since it has no real auth of its own; the
  // AuthService below issues its own local token after a successful call.
  authApiBaseUrl: 'https://jsonplaceholder.typicode.com',
  tokenStorageKey: 'gift_shop_auth_token',
  userStorageKey: 'gift_shop_auth_user',
};
