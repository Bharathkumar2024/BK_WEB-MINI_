const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Item = require('../models/Item');
const auth = require('../middleware/auth');
const fs = require('fs');

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// @route GET /api/files (pass ?parentId=XYZ or omit for root)
router.get('/', auth, async (req, res) => {
  try {
    const parentId = req.query.parentId || null;
    const files = await Item.find({ owner: req.user.id, parentId }).sort({ type: -1, createdAt: -1 });
    res.json(files);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// @route GET /api/files/storage
router.get('/storage', auth, async (req, res) => {
  try {
    const files = await Item.find({ owner: req.user.id, type: 'file' });
    const totalBytes = files.reduce((acc, file) => acc + (file.size || 0), 0);
    res.json({ totalBytes, limitBytes: 5 * 1024 * 1024 * 1024 }); // mock 5GB limit
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route PUT /api/files/:id/rename
router.put('/:id/rename', auth, async (req, res) => {
  try {
    const item = await Item.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { name: req.body.name },
      { new: true }
    );
    res.json(item);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route PUT /api/files/:id/favorite
router.put('/:id/favorite', auth, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.user.id });
    if (!item) return res.status(404).json({ msg: 'Not found' });
    item.favorite = !item.favorite;
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route POST /api/files/folder
router.post('/folder', auth, async (req, res) => {
  try {
    const { name, parentId } = req.body;
    const newFolder = new Item({
      name,
      type: 'folder',
      parentId: parentId || null,
      owner: req.user.id
    });
    const saved = await newFolder.save();
    res.json(saved);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// @route POST /api/files/upload
router.post('/upload', auth, upload.array('files'), async (req, res) => {
  try {
    const parentId = req.body.parentId === 'null' ? null : req.body.parentId;
    const savedFiles = [];

    for (let i = 0; i < req.files.length; i++) {
      const f = req.files[i];
      const newItem = new Item({
        name: f.originalname,
        type: 'file',
        mimeType: f.mimetype,
        size: f.size,
        parentId: parentId || null,
        owner: req.user.id,
        filePath: f.path // e.g. uploads/12312-324.jpg
      });
      const saved = await newItem.save();
      savedFiles.push(saved);
    }
    res.json(savedFiles);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Helper for recursive delete (very simple)
async function recursiveDelete(itemId) {
  const children = await Item.find({ parentId: itemId });
  for (let c of children) {
    await recursiveDelete(c._id);
  }
  const item = await Item.findById(itemId);
  if (item.type === 'file' && item.filePath) {
    try { fs.unlinkSync(item.filePath); } catch (e) { console.error('file missing'); }
  }
  await Item.findByIdAndDelete(itemId);
}

// @route DELETE /api/files/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.user.id });
    if (!item) return res.status(404).json({ msg: 'Item not found' });
    
    await recursiveDelete(item._id);
    res.json({ msg: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// @route GET /api/files/breadcrumbs/:id
router.get('/breadcrumbs/:id', auth, async (req, res) => {
  try {
    let currentId = req.params.id;
    let breadcrumbs = [];
    while (currentId && currentId !== 'null') {
      const folder = await Item.findById(currentId);
      if (folder) {
        breadcrumbs.unshift({ id: folder._id, name: folder.name });
        currentId = folder.parentId;
      } else {
        break;
      }
    }
    res.json(breadcrumbs);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
