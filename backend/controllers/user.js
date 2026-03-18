const { User } = require("../models/user")
const {v4: uuidV4} = require('uuid')
const {setUser,getUser} = require('../service/auth') 
const bcrypt = require("bcrypt")

async function handleUserSignup(req,res){
    const{ name,email,password} = req.body
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
        name,
        email,
        password: hashedPassword,
    });
    return res.json({ message: "Signup successful" });
}


const handleLoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user in database
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    // compare password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }
    const token = setUser(user);
    res.cookie('uid',token)
    res.status(200).json({
      message: "Login successful",
      // credentials: "include",
      user: user
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};

module.exports = {handleUserSignup,handleLoginUser}