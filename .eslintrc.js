module.exports = {
  root: true,
  env: {
    es6: true
  },
  globals: {
    wx: true,
    App: true,
    Page: true,
    getApp: true
  },
  parserOptions: {
    ecmaVersion: 2020
  },
  rules: {
    semi: [2, 'never'],
    quotes: [2, 'single']
  }
}
