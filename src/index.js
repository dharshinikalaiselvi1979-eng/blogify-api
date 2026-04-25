require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const dns = require('dns');

dns.setDefaultResultOrder('ipv4first');

const app = express();
app.use(express.json());

const rateLimiter = require('./middlewares/rateLimiter');
app.use(rateLimiter);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.log(err));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

app.get('/health', (req, res) => res.json({ status: "OK" }));

app.listen(process.env.PORT, () =>
  console.log(`Server running on ${process.env.PORT}`)
);