const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  type:         { type: String, enum: ['file', 'folder'], required: true },
  mimeType:     { type: String },
  size:         { type: Number },
  parentId:     { type: mongoose.Schema.Types.ObjectId, ref: 'Item', default: null },
  owner:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  filePath:     { type: String },
  favorite:     { type: Boolean, default: false },
  offlineSaved: { type: Boolean, default: false },
  // Soft delete (Trash)
  deleted:      { type: Boolean, default: false },
  deletedAt:    { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
