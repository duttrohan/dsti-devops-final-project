
const express = require('express')
const userController = require('../controllers/user')

const userRouter = express.Router()

/**
 * @typedef User
 * @property {string} username.required - Username
 * @property {string} firstname - First name
 * @property {string} lastname - Last name
 */

/**
 * @route POST /user
 * @group User - User management
 * @param {User.model} user.body.required - User information
 * @returns {object} 201 - User created successfully
 * @returns {object} 400 - Invalid parameters or user already exists
 */
userRouter.post('/', (req, resp) => {
  userController.create(req.body, (err, res) => {
    if (err) {
      return resp.status(400).json({
        status: "error",
        msg: err.message
      })
    }

    resp.status(201).json({
      status: "success",
      msg: res
    })
  })
})

/**
 * @route PUT /user/{username}
 * @group User - User management
 * @param {string} username.path.required - Username
 * @param {User.model} user.body.required - Fields to update
 * @returns {object} 200 - User updated successfully
 * @returns {object} 400 - Invalid update request
 * @returns {object} 404 - User not found
 */
userRouter.put('/:username', (req, resp) => {
  const username = req.params.username

  userController.update(username, req.body, (err, res) => {
    if (err) {
      const statusCode = err.message === "User not found" ? 404 : 400

      return resp.status(statusCode).json({
        status: "error",
        msg: err.message
      })
    }

    resp.status(200).json({
      status: "success",
      msg: res
    })
  })
})

/**
 * @route DELETE /user/{username}
 * @group User - User management
 * @param {string} username.path.required - Username
 * @returns {object} 200 - User deleted successfully
 * @returns {object} 404 - User not found
 */
userRouter.delete('/:username', (req, resp) => {
  const username = req.params.username

  userController.delete(username, (err, res) => {
    if (err) {
      const statusCode = err.message === "User not found" ? 404 : 400

      return resp.status(statusCode).json({
        status: "error",
        msg: err.message
      })
    }

    resp.status(200).json({
      status: "success",
      msg: res
    })
  })
})

/**
 * @route GET /user/{username}
 * @group User - User management
 * @param {string} username.path.required - Username
 * @returns {object} 200 - User retrieved successfully
 * @returns {object} 404 - User not found
 */
userRouter.get('/:username', (req, resp) => {
  const username = req.params.username

  userController.get(username, (err, res) => {
    if (err) {
      return resp.status(404).json({
        status: "error",
        msg: err.message
      })
    }

    resp.status(200).json({
      status: "success",
      msg: res
    })
  })
})

module.exports = userRouter
