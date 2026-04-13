const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['file', 'folder'], required: true },
  mimeType: { type: String }, // For files
  size: { type: Number }, // For files
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', default: null },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filePath: { type: String }, // Path to the binary stored on disk
  favorite: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
