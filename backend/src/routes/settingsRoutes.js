const express = require('express');
const router = express.Router();
const { get, update } = require('../controller/settingsController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', get);
router.put('/', protect, update);

module.exports = router;
