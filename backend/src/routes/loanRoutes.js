const express = require('express');
const router = express.Router();
const loanController = require('../controller/loanController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', loanController.getAll);
router.get('/:id', loanController.getById);
router.post('/', loanController.create);
router.put('/:id', protect, loanController.update);
router.delete('/:id', protect, loanController.delete);

module.exports = router;
