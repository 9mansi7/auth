const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: function () {
            return !this.googleId; // password required only if NOT Google user
        }
    },

    googleId: {
        type: String
    }
}, { timestamps: true })

const User = mongoose.model("user", userSchema)

module.exports = { User, }