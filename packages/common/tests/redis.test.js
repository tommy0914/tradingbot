// packages/common/tests/redis.test.js
const { createRedisClient } = require('../src/redis');

describe('Redis Client', () => {
  it('should create a client with default URL', () => {
    const client = createRedisClient();
    expect(client.options.host).toBe('localhost');
    expect(client.options.port).toBe(6379);
  });
});
