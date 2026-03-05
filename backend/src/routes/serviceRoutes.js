const express = require('express');
const router = express.Router();

const {
  getAll,
  getActive,
  getById,
  getBySlug,
  create,
  update,
  delete: deleteService
} = require('../controller/serviceController');

const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');


// =====================================
// 🌍 PUBLIC ROUTES (Frontend)
// =====================================
router.get('/active', getActive);
router.get('/slug/:slug', getBySlug);

router.get('/', protect, getAll);
router.get('/:id', protect, getById);
router.post('/', protect, upload.single('image'), create);
router.put('/:id', protect, upload.single('image'), update);
router.delete('/:id', protect, deleteService);



module.exports = router;
