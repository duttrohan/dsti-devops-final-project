
const app = require('../src/index')
const chai = require('chai')
const chaiHttp = require('chai-http')
const db = require('../src/dbClient')

chai.use(chaiHttp)

describe('User REST API', () => {

  beforeEach(() => {
    // Clean DB before each test
    db.flushdb()
  })

  after(() => {
    app.close()
    db.quit()
  })

  describe('POST /user', () => {

    it('create a new user', (done) => {
      const user = {
        username: 'sergkudinov',
        firstname: 'Sergei',
        lastname: 'Kudinov'
      }

      chai.request(app)
        .post('/user')
        .send(user)
        .then((res) => {
          chai.expect(res).to.have.status(201)
          chai.expect(res.body.status).to.equal('success')
          chai.expect(res).to.be.json
          done()
        })
        .catch(done)
    })

    it('pass wrong parameters', (done) => {
      const user = {
        firstname: 'Sergei',
        lastname: 'Kudinov'
      }

      chai.request(app)
        .post('/user')
        .send(user)
        .then((res) => {
          chai.expect(res).to.have.status(400)
          chai.expect(res.body.status).to.equal('error')
          chai.expect(res).to.be.json
          done()
        })
        .catch(done)
    })
  })

  describe('GET /user/:username', () => {

    it('get a user by username', (done) => {
      const user = {
        username: 'testuser',
        firstname: 'Test',
        lastname: 'User'
      }

      chai.request(app)
        .post('/user')
        .send(user)
        .then(() => {
          return chai.request(app).get('/user/testuser')
        })
        .then((res) => {
          chai.expect(res).to.have.status(200)
          chai.expect(res.body.status).to.equal('success')
          chai.expect(res.body.msg).to.eql({
            firstname: 'Test',
            lastname: 'User'
          })
          chai.expect(res).to.be.json
          done()
        })
        .catch(done)
    })

    it('cannot get a user when it does not exist', (done) => {
      chai.request(app)
        .get('/user/unknownuser')
        .end((err, res) => {
          if (!res) return done(err)

          chai.expect(res).to.have.status(404)
          chai.expect(res.body.status).to.equal('error')
          chai.expect(res).to.be.json
          done()
        })
    })
  })

  describe('PUT /user/:username', () => {

    it('update an existing user', (done) => {
      const user = {
        username: 'updateapiuser',
        firstname: 'Old',
        lastname: 'Name'
      }

      chai.request(app)
        .post('/user')
        .send(user)
        .then(() => {
          return chai.request(app)
            .put('/user/updateapiuser')
            .send({ firstname: 'New' })
        })
        .then((res) => {
          chai.expect(res).to.have.status(200)
          chai.expect(res.body.status).to.equal('success')

          return chai.request(app).get('/user/updateapiuser')
        })
        .then((res) => {
          chai.expect(res).to.have.status(200)
          chai.expect(res.body.msg.firstname).to.equal('New')
          chai.expect(res.body.msg.lastname).to.equal('Name')
          done()
        })
        .catch(done)
    })

    it('cannot update a user that does not exist', (done) => {
      chai.request(app)
        .put('/user/unknownuser')
        .send({ firstname: 'New' })
        .then((res) => {
          chai.expect(res).to.have.status(404)
          chai.expect(res.body.status).to.equal('error')
          done()
        })
        .catch(done)
    })

    it('cannot update with an empty object', (done) => {
      chai.request(app)
        .put('/user/unknownuser')
        .send({})
        .then((res) => {
          chai.expect(res).to.have.status(400)
          chai.expect(res.body.status).to.equal('error')
          done()
        })
        .catch(done)
    })

  })

  describe('DELETE /user/:username', () => {

    it('delete an existing user', (done) => {
      const user = {
        username: 'deleteapiuser',
        firstname: 'Delete',
        lastname: 'User'
      }

      chai.request(app)
        .post('/user')
        .send(user)
        .then(() => {
          return chai.request(app).delete('/user/deleteapiuser')
        })
        .then((res) => {
          chai.expect(res).to.have.status(200)
          chai.expect(res.body.status).to.equal('success')

          return chai.request(app).get('/user/deleteapiuser')
        })
        .then((res) => {
          chai.expect(res).to.have.status(404)
          chai.expect(res.body.status).to.equal('error')
          done()
        })
        .catch(done)
    })

    it('cannot delete a user that does not exist', (done) => {
      chai.request(app)
        .delete('/user/unknownuser')
        .then((res) => {
          chai.expect(res).to.have.status(404)
          chai.expect(res.body.status).to.equal('error')
          done()
        })
        .catch(done)
    })

  })

  describe('GET /health', () => {

    it('should return application health status', (done) => {
      chai.request(app)
        .get('/health')
        .end((err, res) => {
          if (err) return done(err)

          chai.expect(res).to.have.status(200)
          chai.expect(res.body.status).to.equal('success')
          chai.expect(res.body.message).to.equal('Application is healthy')
          chai.expect(res).to.be.json

          done()
        })
    })

  })

  describe('GET /api-docs', () => {

    it('should load Swagger UI documentation', (done) => {
      chai.request(app)
        .get('/api-docs')
        .end((err, res) => {
          if (err) return done(err)

          chai.expect(res).to.have.status(200)
          chai.expect(res.text).to.include('swagger')

          done()
        })
    })

  })

})
