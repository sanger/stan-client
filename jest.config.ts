/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */
import type { Config } from 'jest';

const tsJestOptions = {
  tsconfig: {
    module: 'commonjs',
    moduleResolution: 'node10',
    allowJs: true
  }
};

const config: Config = {
  transform: {
    '^.+\\.tsx?$': ['ts-jest', tsJestOptions],
    '^.+\\.m?js$': ['babel-jest', { plugins: ['@babel/plugin-transform-modules-commonjs'] }]
  },
  transformIgnorePatterns: ['/node_modules/(?!@faker-js/faker)'],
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
