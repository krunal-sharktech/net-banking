const Blog = require("../model/Blog")

exports.createBlog = async (req, res) => {
  try {
    const { title, description, content, status } = req.body

    const blog = await Blog.create({
      title,
      description,
      content,
      status,
      image: req.file ? req.file.filename : ""
    })

    res.status(201).json(blog)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 })
    res.json(blogs)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getSingleBlog = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug })
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" })
    }
    res.json(blog)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" })
    }

    blog.title = req.body.title || blog.title
    blog.description = req.body.description || blog.description
    blog.content = req.body.content || blog.content
    blog.status = req.body.status || blog.status

    if (req.file) {
      blog.image = req.file.filename
    }

    const updated = await blog.save()
    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.deleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id)
    res.json({ message: "Blog deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}