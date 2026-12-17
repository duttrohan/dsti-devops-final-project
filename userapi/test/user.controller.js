
const { expect } = require('chai')
const userController = require('../src/controllers/user')
const db = require('../src/dbClient')

describe('User', () => {

  beforeEach(() => {
    // Clean DB before each test
    db.flushdb()
  })

  describe('Create', () => {

    it('create a new user', (done) => {
      const user = {
        username: 'sergkudinov',
        firstname: 'Sergei',
        lastname: 'Kudinov'
      }

      userController.create(user, (err, result) => {
        expect(err).to.equal(null)
        expect(result).to.equal('OK')
        done()
      })
    })

    it('passing wrong user parameters', (done) => {
      const user = {
        firstname: 'Sergei',
        lastname: 'Kudinov'
      }

      userController.create(user, (err, result) => {
        expect(err).to.not.equal(null)
        expect(result).to.equal(null)
        done()
      })
    })

    it('avoid creating an existing user', (done) => {
      const user = {
        username: 'sergkudinov',
        firstname: 'Sergei',
        lastname: 'Kudinov'
      }

      userController.create(user, (err, result) => {
        expect(err).to.equal(null)
        expect(result).to.equal('OK')

        userController.create(user, (err, result) => {
          expect(err).to.not.equal(null)
          expect(err.message).to.equal('User already exists')
          expect(result).to.equal(null)
          done()
        })
      })
    })

  })

  describe('Get', () => {

    it('get a user by username', (done) => {
      const user = {
        username: 'testuser',
        firstname: 'Test',
        lastname: 'User'
      }

      userController.create(user, (err) => {
        expect(err).to.equal(null)

        userController.get('testuser', (err, result) => {
          expect(err).to.equal(null)
          expect(result).to.eql({
            firstname: 'Test',
            lastname: 'User'
          })
          done()
        })
      })
    })

    it('cannot get a user when it does not exist', (done) => {
      userController.get('unknownuser', (err, result) => {
        expect(err).to.not.equal(null)
        expect(result).to.equal(null)
        done()
      })
    })

  })

  describe('Update', () => {

    it('update an existing user', (done) => {
      const user = {
        username: 'updateuser',
        firstname: 'Old',
        lastname: 'Name'
      }

      userController.create(user, (err) => {
        expect(err).to.equal(null)

        userController.update('updateuser', {
          firstname: 'New',
          lastname: 'Name'
        }, (err, result) => {
          expect(err).to.equal(null)
          expect(result).to.equal('OK')

          userController.get('updateuser', (err, updatedUser) => {
            expect(err).to.equal(null)
            expect(updatedUser.firstname).to.equal('New')
            expect(updatedUser.lastname).to.equal('Name')
            done()
          })
        })
      })
    })

    it('update only the provided field', (done) => {
      const user = {
        username: 'partialuser',
        firstname: 'Original',
        lastname: 'Lastname'
      }

      userController.create(user, (err) => {
        expect(err).to.equal(null)

        userController.update('partialuser', {
          firstname: 'Updated'
        }, (err) => {
          expect(err).to.equal(null)

          userController.get('partialuser', (err, updatedUser) => {
            expect(err).to.equal(null)
            expect(updatedUser.firstname).to.equal('Updated')
            expect(updatedUser.lastname).to.equal('Lastname')
            done()
          })
        })
      })
    })

    it('cannot update a user that does not exist', (done) => {
      userController.update('unknownuser', {
        firstname: 'Updated'
      }, (err, result) => {
        expect(err).to.not.equal(null)
        expect(err.message).to.equal('User not found')
        expect(result).to.equal(null)
        done()
      })
    })

    it('cannot update with an empty object', (done) => {
      userController.update('unknownuser', {}, (err, result) => {
        expect(err).to.not.equal(null)
        expect(err.message).to.equal('No user fields to update')
        expect(result).to.equal(null)
        done()
      })
    })

  })

  describe('Delete', () => {

    it('delete an existing user', (done) => {
      const user = {
        username: 'deleteuser',
        firstname: 'Delete',
        lastname: 'User'
      }

      userController.create(user, (err) => {
        expect(err).to.equal(null)

        userController.delete('deleteuser', (err, result) => {
          expect(err).to.equal(null)
          expect(result).to.equal(1)

          userController.get('deleteuser', (err, deletedUser) => {
            expect(err).to.not.equal(null)
            expect(deletedUser).to.equal(null)
            done()
          })
        })
      })
    })

    it('cannot delete a user that does not exist', (done) => {
      userController.delete('unknownuser', (err, result) => {
        expect(err).to.not.equal(null)
        expect(err.message).to.equal('User not found')
        expect(result).to.equal(null)
        done()
      })
    })

  })

})
