require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const app = express();
const uploadsDir = path.join(__dirname, 'uploads');
app.use(cors());
app.use(express.json());
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/files', require('./routes/files'));
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/filehub';
async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected successfully');
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
}
startServer();
