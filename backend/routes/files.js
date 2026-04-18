const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Item = require('../models/Item');
const auth = require('../middleware/auth');
const fs = require('fs');

// Configure multer — 500 MB per file max
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname))
});
const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500 MB
});

// ════════════════════════════════════════
// ALL SPECIFIC NAMED ROUTES (before :id)
// ════════════════════════════════════════

// GET /api/files — root folder or subfolder items
router.get('/', auth, async (req, res) => {
  try {
    const parentId = req.query.parentId || null;
    const files = await Item.find({ owner: req.user.id, parentId, deleted: { $ne: true } })
      .sort({ type: -1, createdAt: -1 });
    res.json(files);
  } catch (err) {
    console.error('GET /files error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/files/storage
router.get('/storage', auth, async (req, res) => {
  try {
    const files = await Item.find({ owner: req.user.id, type: 'file', deleted: { $ne: true } });
    const totalBytes = files.reduce((acc, f) => acc + (f.size || 0), 0);
    res.json({ totalBytes, limitBytes: 5 * 1024 * 1024 * 1024 });
  } catch (err) {
    console.error('GET /storage error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/files/recent
router.get('/recent', auth, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.user.id, deleted: { $ne: true } })
      .sort({ updatedAt: -1 }).limit(30);
    res.json(items);
  } catch (err) {
    console.error('GET /recent error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/files/favorites
router.get('/favorites', auth, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.user.id, favorite: true, deleted: { $ne: true } })
      .sort({ updatedAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('GET /favorites error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/files/offline
router.get('/offline', auth, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.user.id, offlineSaved: true, deleted: { $ne: true } })
      .sort({ updatedAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('GET /offline error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/files/trash
router.get('/trash', auth, async (req, res) => {
  try {
    const items = await Item.find({ owner: req.user.id, deleted: true })
      .sort({ deletedAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('GET /trash error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/files/media/photos
router.get('/media/photos', auth, async (req, res) => {
  try {
    const items = await Item.find({
      owner: req.user.id, type: 'file', deleted: { $ne: true },
      mimeType: { $regex: /^image\// }
    }).sort({ updatedAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('GET /media/photos error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/files/media/videos
router.get('/media/videos', auth, async (req, res) => {
  try {
    const items = await Item.find({
      owner: req.user.id, type: 'file', deleted: { $ne: true },
      mimeType: { $regex: /^video\// }
    }).sort({ updatedAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('GET /media/videos error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/files/breadcrumbs/:id
router.get('/breadcrumbs/:id', auth, async (req, res) => {
  try {
    let currentId = req.params.id;
    const breadcrumbs = [];
    while (currentId && currentId !== 'null') {
      const folder = await Item.findById(currentId);
      if (!folder) break;
      breadcrumbs.unshift({ id: folder._id, name: folder.name });
      currentId = folder.parentId;
    }
    res.json(breadcrumbs);
  } catch (err) {
    console.error('GET /breadcrumbs error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// ════════════════════════════════════════
// POST ROUTES
// ════════════════════════════════════════

// POST /api/files/folder
router.post('/folder', auth, async (req, res) => {
  try {
    const { name, parentId } = req.body;
    const newFolder = new Item({ name, type: 'folder', parentId: parentId || null, owner: req.user.id });
    const saved = await newFolder.save();
    res.json(saved);
  } catch (err) {
    console.error('POST /folder error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// POST /api/files/upload
router.post('/upload', auth, (req, res, next) => {
  upload.array('files')(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({ msg: 'File too large. Maximum size is 500 MB per file.' });
      }
      return res.status(400).json({ msg: err.message || 'Upload error' });
    }
    next();
  });
}, async (req, res) => {
  try {
    const parentId = (!req.body.parentId || req.body.parentId === 'null') ? null : req.body.parentId;
    const savedFiles = [];
    for (const f of req.files) {
      const newItem = new Item({
        name: f.originalname,
        type: 'file',
        mimeType: f.mimetype,
        size: f.size,
        parentId,
        owner: req.user.id,
        filePath: f.path
      });
      savedFiles.push(await newItem.save());
    }
    res.json(savedFiles);
  } catch (err) {
    console.error('POST /upload error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// ════════════════════════════════════════
// :id ROUTES — must come AFTER named routes
// ════════════════════════════════════════

// PUT /api/files/:id/rename
router.put('/:id/rename', auth, async (req, res) => {
  try {
    const item = await Item.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { name: req.body.name },
      { new: true }
    );
    if (!item) return res.status(404).json({ msg: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error('PUT /rename error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// PUT /api/files/:id/favorite
router.put('/:id/favorite', auth, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.user.id });
    if (!item) return res.status(404).json({ msg: 'Not found' });
    item.favorite = !item.favorite;
    await item.save();
    res.json(item);
  } catch (err) {
    console.error('PUT /favorite error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// PUT /api/files/:id/offline
router.put('/:id/offline', auth, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.user.id });
    if (!item) return res.status(404).json({ msg: 'Not found' });
    item.offlineSaved = !item.offlineSaved;
    await item.save();
    res.json(item);
  } catch (err) {
    console.error('PUT /offline error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// PUT /api/files/:id/restore (from trash)
router.put('/:id/restore', auth, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.user.id });
    if (!item) return res.status(404).json({ msg: 'Not found' });
    item.deleted = false;
    item.deletedAt = null;
    await item.save();
    res.json(item);
  } catch (err) {
    console.error('PUT /restore error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// DELETE /api/files/:id — soft delete (move to trash)
router.delete('/:id', auth, async (req, res) => {
  try {
    // Make sure it's not the permanent delete route
    if (req.params.id === 'permanent') return res.status(400).json({ msg: 'Invalid request' });
    const item = await Item.findOne({ _id: req.params.id, owner: req.user.id });
    if (!item) return res.status(404).json({ msg: 'Not found' });
    item.deleted = true;
    item.deletedAt = new Date();
    item.favorite = false;
    item.offlineSaved = false;
    await item.save();
    res.json({ msg: 'Moved to Trash' });
  } catch (err) {
    console.error('DELETE /:id error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// DELETE /api/files/:id/permanent — permanently delete
router.delete('/:id/permanent', auth, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.user.id });
    if (!item) return res.status(404).json({ msg: 'Not found' });
    if (item.filePath) {
      try { fs.unlinkSync(item.filePath); } catch (e) { /* already gone */ }
    }
    await Item.deleteOne({ _id: item._id });
    res.json({ msg: 'Permanently deleted' });
  } catch (err) {
    console.error('DELETE /permanent error:', err);
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
