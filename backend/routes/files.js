const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const pdfParse = require('pdf-parse');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

const filesMetaPath = path.join(__dirname, '../data/files.json');
const uploadsDir = path.join(__dirname, '../uploads');

const getFiles = () => {
  if (!fs.existsSync(filesMetaPath)) {
    fs.writeFileSync(filesMetaPath, JSON.stringify([]));
    return [];
  }
  return JSON.parse(fs.readFileSync(filesMetaPath, 'utf8'));
};

const saveFiles = (files) => {
  fs.writeFileSync(filesMetaPath, JSON.stringify(files, null, 2));
};

const stripContent = (file) => {
  const { content, ...rest } = file;
  return rest;
};

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (req, file, cb) => {
    cb(null, `${uuidv4()}.pdf`);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') cb(null, true);
    else cb(new Error('Only PDF files are allowed'));
  },
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit
});

// Upload PDF
router.post('/upload', authMiddleware, upload.single('pdf'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file provided' });

  try {
    const fileBuffer = fs.readFileSync(req.file.path);
    let content = '';
    try {
      const pdfData = await pdfParse(fileBuffer);
      content = pdfData.text || '';
    } catch (e) {
      // PDF parsing failed — store without content (still searchable by filename)
    }

    const id = path.basename(req.file.filename, '.pdf');
    const meta = {
      id,
      originalName: req.file.originalname,
      filename: req.file.filename,
      uploadedBy: req.user.username,
      uploadedAt: new Date().toISOString(),
      size: req.file.size,
      content,
    };

    const files = getFiles();
    files.unshift(meta); // newest first
    saveFiles(files);

    res.json({ message: 'File uploaded successfully', file: stripContent(meta) });
  } catch (err) {
    // Clean up file on error
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    res.status(500).json({ message: err.message });
  }
});

// List all files
router.get('/', authMiddleware, (req, res) => {
  const files = getFiles();
  res.json(files.map(stripContent));
});

// Search by filename or content
router.get('/search', authMiddleware, (req, res) => {
  const { q } = req.query;
  if (!q || !q.trim()) return res.json([]);

  const files = getFiles();
  const query = q.toLowerCase().trim();

  const results = files.filter(f =>
    f.originalName.toLowerCase().includes(query) ||
    (f.content && f.content.toLowerCase().includes(query))
  );

  res.json(results.map(stripContent));
});

// Stream/view PDF in browser — accepts token via query string for iframe embedding
router.get('/view/:id', (req, res, next) => {
  // Allow token via ?token=... for iframe src usage
  if (req.query.token && !req.headers.authorization) {
    req.headers.authorization = `Bearer ${req.query.token}`;
  }
  next();
}, authMiddleware, (req, res) => {
  const files = getFiles();
  const file = files.find(f => f.id === req.params.id);
  if (!file) return res.status(404).json({ message: 'File not found' });

  const filePath = path.join(uploadsDir, file.filename);
  if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'File missing on disk' });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${file.originalName}"`);
  fs.createReadStream(filePath).pipe(res);
});

// Download PDF
router.get('/download/:id', authMiddleware, (req, res) => {
  const files = getFiles();
  const file = files.find(f => f.id === req.params.id);
  if (!file) return res.status(404).json({ message: 'File not found' });

  const filePath = path.join(uploadsDir, file.filename);
  if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'File missing on disk' });

  res.download(filePath, file.originalName);
});

// Delete PDF
router.delete('/:id', authMiddleware, (req, res) => {
  const files = getFiles();
  const idx = files.findIndex(f => f.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'File not found' });

  const file = files[idx];
  // Admin can delete any file; users can only delete their own
  if (req.user.role !== 'admin' && file.uploadedBy !== req.user.username) {
    return res.status(403).json({ message: 'Not authorized to delete this file' });
  }

  const filePath = path.join(uploadsDir, file.filename);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

  files.splice(idx, 1);
  saveFiles(files);

  res.json({ message: 'File deleted successfully' });
});

// Get single file info
router.get('/:id', authMiddleware, (req, res) => {
  const files = getFiles();
  const file = files.find(f => f.id === req.params.id);
  if (!file) return res.status(404).json({ message: 'File not found' });
  res.json(stripContent(file));
});

module.exports = router;
