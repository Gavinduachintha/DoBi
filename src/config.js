export const getBaseUrl = () =>
  (process.env.BASE_URL || "http://40.192.99.121:3000").replace(/\/+$/, "");