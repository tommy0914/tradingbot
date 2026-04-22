// services/feed-handler/tests/app.test.js
const { initFeedHandler } = require('../src/app');

describe('Feed Handler', () => {
  it('should initialize and return the redis client', () => {
    const handler = initFeedHandler();
    expect(handler).toHaveProperty('redis');
  });
});
