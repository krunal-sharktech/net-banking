const express = require('express');
const router = express.Router();
const { getAll, getById, create, updateStatus, delete: deleteContact } = require('../controller/contactController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAll);
router.get('/:id', protect, getById);
router.post('/', create);
router.patch('/:id/status', protect, updateStatus);
router.delete('/:id', protect, deleteContact);

module.exports = router;
