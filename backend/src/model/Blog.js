const mongoose = require("mongoose")
const slugify = require("slugify")

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      unique: true
    },
    description: {
      type: String,
      required: true
    },
    content: {
      type: String,
      required: true
    },
    image: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published"
    }
  },
  { timestamps: true }
)

blogSchema.pre("save", function (next) {
  if (this.title) {
    this.slug = slugify(this.title, { lower: true, strict: true })
  }
  next()
})

module.exports = mongoose.model("Blog", blogSchema)