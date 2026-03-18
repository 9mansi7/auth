const UserInfo = require("../models/info.js");
const { getUser } = require("../service/auth");


// CREATE
const createUserInfo = async (req, res) => {

  console.log("BODY:", req.body);
  console.log("COOKIE:", req.cookies);

  const token = req.cookies.uid;
  console.log(getUser(token));
  const user = getUser(token);

  const { name,age, phone, address } = req.body;

  const info = await UserInfo.create({
    userId: user.id,
    name,
    age,
    phone,
    address
  });

  res.status(201).json(info);
};


// READ (only that user's data)
const getUserInfo = async (req, res) => {

  const token = req.cookies.uid;
  const user = getUser(token);

  const data = await UserInfo.find({ userId: user.id });

  res.json(data);
};


// UPDATE
const updateUserInfo = async (req, res) => {

  const token = req.cookies.uid;
  const user = getUser(token);

  const { id } = req.params;

  const updated = await UserInfo.findOneAndUpdate(
    { _id: id, userId: user.id },
    req.body,
    { new: true }
  );

  res.json(updated);
};


// DELETE
const deleteUserInfo = async (req, res) => {

  const token = req.cookies.uid;
  const user = getUser(token);

  const { id } = req.params;

  await UserInfo.findOneAndDelete({
    _id: id,
    userId: user.id
  });

  res.json({ message: "Deleted successfully" });
};


module.exports = {
  createUserInfo,
  getUserInfo,
  updateUserInfo,
  deleteUserInfo
};