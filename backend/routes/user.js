const express = require("express");
const { handleUserSignup,handleLoginUser } = require("../controllers/user");

const router = express.Router();

router.post('/signup',handleUserSignup)
router.post('/',handleLoginUser)
module.exports = router;