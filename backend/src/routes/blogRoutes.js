const express = require("express")
const router = express.Router()
const upload = require("../middleware/upload")

const {
  createBlog,
  getBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog
} = require("../controller/blogController")

router.get("/", getBlogs)

router.get("/:slug", getSingleBlog)

router.post("/", upload.single("image"), createBlog)

router.put("/:id", upload.single("image"), updateBlog)

router.delete("/:id", deleteBlog)

module.exports = router