const CreditCard = require('../model/CreditCard');

/* ===========================
   GET ALL ACTIVE CARDS
=========================== */
exports.getAll = async (req, res) => {
  try {
    const { type, featured } = req.query;

    let query = {};

    if (type && type !== "All") {
      query.cardType = type;
    }

    if (featured === "true") {
      query.isFeatured = true;
    }

    const cards = await CreditCard
      .find(query)
      .sort({ createdAt: -1 });

    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ===========================
   GET SINGLE BY SLUG
=========================== */
exports.getBySlug = async (req, res) => {
  try {
    const card = await CreditCard.findOne({
      slug: req.params.slug,
      isActive: true
    });

    if (!card)
      return res.status(404).json({ message: 'Credit card not found' });

    res.json(card);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ===========================
   CREATE CARD
=========================== */
exports.create = async (req, res) => {
  try {

    const data = {
      ...req.body,
      image: req.file ? `/uploads/${req.file.filename}` : ""
    };

    const card = await CreditCard.create(data);

    res.status(201).json(card);

  } catch (error) {
    console.log("CREATE ERROR:", error);   // 👈 add this
    res.status(400).json({ message: error.message });
  }
};



exports.update = async (req, res) => {
  try {
    const data = req.body;

    if (req.file) {
      data.image = `/uploads/${req.file.filename}`;
    }

    const card = await CreditCard.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );

    res.json(card);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


/* ===========================
   SOFT DELETE (RECOMMENDED)
=========================== */
exports.delete = async (req, res) => {
  try {
    const card = await CreditCard.findByIdAndDelete(req.params.id);

    if (!card) {
      return res.status(404).json({ message: "Card not found" });
    }

    res.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

