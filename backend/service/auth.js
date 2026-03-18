const jwt = require('jsonwebtoken')
const secret = "Mansi99**&&&"

function setUser(user){
    return jwt.sign({
        id: user._id,
        email: user.email
    },secret)
}

function getUser(token){
    if(!token)return null;
    try {
        return jwt.verify(token,secret)
    } catch (error) {
       return null; 
    }
    
}

module.exports = {setUser,getUser}