const mongoose = require("mongoose");

const caseStudySchema = new mongoose.Schema(
  {
    title: String,
    slug: String,
    shortDescription: String,
    fullDescription: String,
    category: String,
    status: {
      type: String,
      default: "active",
    },
    order: {
      type: Number,
      default: 0,
    },
    image: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("CaseStudy", caseStudySchema);