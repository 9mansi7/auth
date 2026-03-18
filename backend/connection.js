const mongoose = require('mongoose')

async function connection(url) {
     mongoose.connect(url)
     .then(() => { console.log('mongoDb connected!') })
     .catch((e) => { console.log(`error ${e}`) }) 
}

module.exports = connection;
