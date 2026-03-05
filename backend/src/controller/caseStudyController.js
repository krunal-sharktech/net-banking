const CaseStudy = require("../model/CaseStudy");
const slugify = require("slugify");

// CREATE
exports.createCaseStudy = async (req, res) => {
  try {
    const {
      title,
      shortDescription,
      fullDescription,
      category,
      status,
      order,
    } = req.body;

    // Generate a URL-friendly slug from the title
    const slug = slugify(title, { lower: true, strict: true });

    const newCaseStudy = new CaseStudy({
      title,
      slug,
      shortDescription,
      fullDescription,
      category,
      status,
      order,
      // FIX: Save only the filename to the database.
      // This ensures cross-platform compatibility (no Windows backslashes).
      image: req.file ? req.file.filename : "",
    });

    await newCaseStudy.save();

    res.status(201).json({
      success: true,
      message: "Case study created successfully",
      data: newCaseStudy,
    });
  } catch (error) {
    console.log("CREATE ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN GET ALL (Fetch all for management table)
exports.getAllCaseStudies = async (req, res) => {
  try {
    const caseStudies = await CaseStudy.find()
      .sort({ order: 1, createdAt: 1 });

    res.json({
      success: true,
      data: caseStudies,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// PUBLIC GET (Fetch active case studies with pagination)
exports.getPublicCaseStudies = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 6;
    const skip = (page - 1) * limit;

    const total = await CaseStudy.countDocuments({ status: "active" });

    const caseStudies = await CaseStudy.find({ status: "active" })
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      data: caseStudies,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE (Fixes the 404 error by finding document via slug parameter)
exports.getSingleCaseStudy = async (req, res) => {
  try {
    // req.params.slug comes from the URL (e.g., /case-study/renewable-energy)
    const caseStudy = await CaseStudy.findOne({
      slug: req.params.slug,
    });

    if (!caseStudy) {
      return res.status(404).json({
        success: false,
        message: "Case study not found in database",
      });
    }

    res.json({
      success: true,
      data: caseStudy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE
exports.updateCaseStudy = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.body.title) {
      updateData.slug = slugify(req.body.title, {
        lower: true,
        strict: true,
      });
    }

    if (req.file) {
      // FIX: Ensure only the filename is updated to maintain path consistency.
      updateData.image = req.file.filename;
    }

    const caseStudy = await CaseStudy.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!caseStudy) {
      return res.status(404).json({
        success: false,
        message: "Case study not found",
      });
    }

    res.json({
      success: true,
      message: "Case study updated successfully",
      data: caseStudy,
    });
  } catch (error) {
    console.log("UPDATE ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE
exports.deleteCaseStudy = async (req, res) => {
  try {
    const caseStudy = await CaseStudy.findByIdAndDelete(req.params.id);

    if (!caseStudy) {
      return res.status(404).json({
        success: false,
        message: "Case study not found",
      });
    }

    res.json({
      success: true,
      message: "Case study deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};