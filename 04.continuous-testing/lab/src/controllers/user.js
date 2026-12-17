
const db = require('../dbClient')

module.exports = {
  create: (user, callback) => {
    // Check parameters
    if (!user.username)
      return callback(new Error("Wrong user parameters"), null)

    // Create User schema
    const userObj = {
      firstname: user.firstname,
      lastname: user.lastname,
    }

    // Check if user already exists
    db.exists(user.username, (err, exists) => {
      if (err) return callback(err, null)

      if (exists) {
        return callback(new Error("User already exists"), null)
      }

      // Save to DB
      db.hmset(user.username, userObj, (err, res) => {
        if (err) return callback(err, null)
        callback(null, res)
      })
    })
  },

  update: (username, user, callback) => {
    // Check username
    if (!username)
      return callback(new Error("Wrong user parameters"), null)

    // Prepare fields to update
    const userObj = {}

    if (user.firstname !== undefined)
      userObj.firstname = user.firstname

    if (user.lastname !== undefined)
      userObj.lastname = user.lastname

    // Check that at least one field was provided
    if (Object.keys(userObj).length === 0)
      return callback(new Error("No user fields to update"), null)

    // Check if user exists
    db.exists(username, (err, exists) => {
      if (err) return callback(err, null)

      if (!exists)
        return callback(new Error("User not found"), null)

      // Update user in Redis
      db.hmset(username, userObj, (err, result) => {
        if (err) return callback(err, null)
        callback(null, result)
      })
    })
  },

  delete: (username, callback) => {
    // Check username
    if (!username)
      return callback(new Error("Wrong user parameters"), null)

    // Check if user exists
    db.exists(username, (err, exists) => {
      if (err) return callback(err, null)

      if (!exists)
        return callback(new Error("User not found"), null)

      // Delete user from Redis
      db.del(username, (err, result) => {
        if (err) return callback(err, null)
        callback(null, result)
      })
    })
  },

  get: (username, callback) => {
    if (!username)
      return callback(new Error("Wrong user parameters"), null)

    db.hgetall(username, (err, user) => {
      if (err) return callback(err, null)

      if (!user)
        return callback(new Error("User not found"), null)

      callback(null, user)
    })
  }
}
