
const express = require('express')
const userRouter = require('./routes/user')
const bodyParser = require('body-parser')

const app = express()
const port = process.env.PORT || 3000

// Redis database connection
const db = require('./dbClient')

db.on("error", (err) => {
  console.error(err)
})

// Middleware
app.use(bodyParser.urlencoded({
  extended: false
}))

app.use(bodyParser.json())

// Home route
app.get('/', (req, res) => {
  res.send('Hello World!')
})

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Application is healthy"
  })
})

// User API routes
app.use('/user', userRouter)

// Swagger configuration
const expressSwagger = require('express-swagger-generator')(app)

const swaggerOptions = {
  swaggerDefinition: {
    info: {
      description: 'Documentation for the DSTI User REST API',
      title: 'DSTI User API',
      version: '1.0.0'
    },
    host: `localhost:${port}`,
    basePath: '/',
    produces: ['application/json'],
    schemes: ['http']
  },
  basedir: __dirname,
  files: ['./routes/*.js']
}

expressSwagger(swaggerOptions)

// Start application
const server = app.listen(port, (err) => {
  if (err) throw err
  console.log("Server listening the port " + port)
})

module.exports = server
