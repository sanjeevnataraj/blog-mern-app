const Post = require('../models/Post');

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
const getPosts = async (req, res) => {
  try {
    const posts = await Post.find({}).sort({ createdAt: -1 }); // Newest first
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    let image_url = '';

    if (req.file) {
      image_url = req.file.path; // Multer-Cloudinary returns the secure URL in path
    }

    const post = new Post({
      author: req.user._id,
      authorName: req.user.username,
      title,
      content,
      image_url,
    });

    const createdPost = await post.save();
    res.status(201).json(createdPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a post
// @route   PUT /api/posts/:id
// @access  Private
const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to update this post' });
    }

    const { title, content, retain_image } = req.body;
    let image_url = post.image_url;

    if (req.file) {
      image_url = req.file.path; // new image uploaded
    } else if (retain_image === 'false') {
      image_url = ''; // user explicitly removed the image
    }

    post.title = title || post.title;
    post.content = content || post.content;
    post.image_url = image_url;

    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPosts,
  createPost,
  updatePost,
};
