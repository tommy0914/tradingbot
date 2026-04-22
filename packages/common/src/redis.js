// packages/common/src/redis.js
const Redis = require('ioredis');

function createRedisClient(url = 'redis://localhost:6379') {
  return new Redis(url, { lazyConnect: true });
}

module.exports = { createRedisClient };
