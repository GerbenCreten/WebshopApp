// Jest setup file for global test configuration
import { getLogger } from '../src/core/logging';

// Set longer timeout for all tests globally
jest.setTimeout(30000);

// Mock console.log to reduce noise in test output unless explicitly needed
const originalConsoleLog = console.log;
const originalConsoleError = console.error;

beforeAll(() => {
  // Reduce logging noise during tests
  console.log = jest.fn();
  console.error = jest.fn();
  
  // Suppress logger output during tests
  const logger = getLogger();
  logger.silent = true;
});

afterAll(() => {
  // Restore original console methods
  console.log = originalConsoleLog;
  console.error = originalConsoleError;
});

// Add custom matcher for better error reporting
declare global {
  namespace jest {
    interface Matchers<R> {
      toBeWithinTimeout(timeout: number): R;
    }
  }
}

expect.extend({
  toBeWithinTimeout(received: number, timeout: number) {
    const pass = received <= timeout;
    return {
      message: () =>
        pass
          ? `Expected ${received}ms to exceed ${timeout}ms`
          : `Expected ${received}ms to be within ${timeout}ms timeout`,
      pass,
    };
  },
});
