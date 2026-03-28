const express = require('express');
const router = express.Router();
const { getPosts, createPost, updatePost } = require('../controllers/postController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.route('/').get(getPosts).post(protect, upload.single('image'), createPost);
router.route('/:id').put(protect, upload.single('image'), updatePost);

module.exports = router;
