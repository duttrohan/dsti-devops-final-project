
const { expect } = require('chai')
let db

describe('Redis', () => {

  before(() => {
    db = require('../src/dbClient')
  })

  it('should connect to Redis', () => {
    expect(db.connected).to.eql(true)
  })

  it('should write and read data from Redis', (done) => {
    db.set('dsti_test_key', 'dsti_test_value', (err, result) => {
      expect(err).to.equal(null)
      expect(result).to.equal('OK')

      db.get('dsti_test_key', (err, value) => {
        expect(err).to.equal(null)
        expect(value).to.equal('dsti_test_value')

        db.del('dsti_test_key', (err) => {
          expect(err).to.equal(null)
          done()
        })
      })
    })
  })

})
