module.exports = {
  //use ts-jest preset for testing typescript files with jest
  preset: "ts-jest",

  //Set the test invironment to Node.js
  testEnvironment: "node",

  //Define the root directory for tests and modules
  root: ["<rootDir>/tests"],

  //Use ts-jest to transform Typescript Files
  transform: {
    "^.+\\.tsx?$": "ts-jest",
  },

  //Regular expression to find the test files
  testRegex: "((\\.|/)(test|spec))\\.tsx?$",

  //File extension to recognize in module resolution
  moduleFileExtension: ["ts", "tsx", "js", "jsx", "json", "node"],
};
