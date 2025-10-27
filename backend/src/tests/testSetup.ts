/**
 * @summary
 * Global test environment setup
 *
 * @module tests
 */

// Set test environment
process.env.NODE_ENV = 'test';

// Global test setup
beforeAll(() => {
  console.log('🧪 Starting test suite...');
});

afterAll(() => {
  console.log('✅ Test suite completed');
});
