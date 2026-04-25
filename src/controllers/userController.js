const User = require('../models/User');

exports.getUsers = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;

  const users = await User.find()
    .select('-password')
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(users);
};