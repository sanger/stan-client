/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

import type { Config } from 'jest';

const config: Config = {
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
    // @faker-js/faker 10 ships only ES modules, which Jest can't load as
    // they are: babel-jest turns their import/export into require().
    '/node_modules/@faker-js/faker/.+\\.js$': ['babel-jest', { plugins: ['@babel/plugin-transform-modules-commonjs'] }]
  },
  // Jest doesn't transform node_modules by default; let faker through.
  transformIgnorePatterns: ['/node_modules/(?!@faker-js/faker/)'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy'
  },
  testEnvironment: '<rootDir>/jsdom-extended.js',
  testEnvironmentOptions: {
    customExportConditions: ['']
  },
  testMatch: ['<rootDir>/tests/unit/**/*.spec.{js,jsx,ts,tsx}', '<rootDir>/tests/e2e/**/*.spec.{js,jsx,ts,tsx}'],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],

  testPathIgnorePatterns: ['/node_modules/'],
  moduleDirectories: ['node_modules', 'src']
};

export default config;
