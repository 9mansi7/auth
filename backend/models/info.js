const mongoose = require("mongoose");

const userInfoSchema = new mongoose.Schema({

  userId: {
    type: String,     // UUID of logged-in user
    required: true
  },
  name:{
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  address: {
    type: String,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("UserInfo", userInfoSchema);