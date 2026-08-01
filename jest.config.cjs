module.exports = {
  testEnvironment: "jest-environment-jsdom",
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": [
      "babel-jest",
      { configFile: "./jest.babel.config.cjs" },
    ],
  },
  testPathIgnorePatterns: ["/node_modules/", ".next/"],
};
