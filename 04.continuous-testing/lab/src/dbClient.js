
var redis = require("redis");
const configure = require('./configure')

const config = configure()

const db = process.env.REDIS_URL
  ? redis.createClient(process.env.REDIS_URL)
  : redis.createClient({
      host: config.redis.host,
      port: config.redis.port
    });

db.on("error", (err) => console.error("Redis error :", err));

process.on('SIGINT', function () {
  db.quit(() => {
    console.log("\nRedis disconnected. Server stopped.");
    process.exit(0);
  });
});

module.exports = db
