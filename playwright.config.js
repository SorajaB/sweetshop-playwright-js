
/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  use: {
    baseURL: 'https://sweetshop.netlify.app/',
    headless: true,
  },
  reporter: [['list']],
};
module.exports = config;
