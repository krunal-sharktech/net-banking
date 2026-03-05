const Service = require('../model/Service');
const slugify = require('slugify');


// =========================
// CREATE SERVICE
// =========================
exports.create = async (req, res) => {
  try {
    const { title, shortDescription, description, features, order } = req.body;

    if (!title || !shortDescription || !description) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const slug = slugify(title, { lower: true, strict: true });

    const existing = await Service.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: "Service with this title already exists" });
    }

    const image = req.file ? `uploads/${req.file.filename}` : null;

    const service = await Service.create({
      title,
      slug,
      shortDescription,
      description,
      image,
      features: features ? JSON.parse(features) : [],
      order
    });

    res.status(201).json(service);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =========================
// GET ALL SERVICES (ADMIN)
// =========================
exports.getAll = async (req, res) => {
  try {
    const services = await Service.find()
      .sort({ order: 1, createdAt: -1 });

    res.json(services);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =========================
// GET ACTIVE SERVICES (FRONTEND)
// =========================
exports.getActive = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 });

    res.json(services);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =========================
// GET SERVICE BY SLUG (PUBLIC)
// =========================
exports.getBySlug = async (req, res) => {
  try {
    const service = await Service.findOne({
      slug: req.params.slug,
      isActive: true
    });

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(service);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =========================
// GET BY ID (ADMIN)
// =========================
exports.getById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(service);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =========================
// UPDATE SERVICE
// =========================
exports.update = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    if (req.body.title && req.body.title !== service.title) {
      const newSlug = slugify(req.body.title, { lower: true, strict: true });

      const slugExists = await Service.findOne({ slug: newSlug, _id: { $ne: service._id } });
      if (slugExists) {
        return res.status(400).json({ message: "Another service with this title already exists" });
      }

      service.slug = newSlug;
      service.title = req.body.title;
    }

    if (req.file) {
      service.image = `uploads/${req.file.filename}`;
    }

    service.shortDescription = req.body.shortDescription || service.shortDescription;
    service.description = req.body.description || service.description;
    service.order = req.body.order ?? service.order;

    if (req.body.features) {
      service.features = JSON.parse(req.body.features);
    }

    const updatedService = await service.save();

    res.json(updatedService);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// =========================
// SOFT DELETE SERVICE
// =========================
exports.delete = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    service.isActive = false;
    await service.save();

    res.json({ message: "Service deactivated successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
