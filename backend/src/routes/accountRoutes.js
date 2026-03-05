const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, delete: deleteAccount } = require('../controller/accountController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', protect, create);
router.put('/:id', protect, update);
router.delete('/:id', protect, deleteAccount);

module.exports = router;
