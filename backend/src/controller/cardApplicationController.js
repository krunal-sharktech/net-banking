const CardApplication = require("../model/CardApplication");

const createCardApplication = async (req, res) => {
  try {
    const application = await CardApplication.create(req.body);
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: "Error creating application" });
  }
};

const getCardApplications = async (req, res) => {
  try {
    const applications = await CardApplication.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching applications" });
  }
};

const deleteCardApplication = async (req, res) => {
  try {
    await CardApplication.findByIdAndDelete(req.params.id);
    res.json({ message: "Application deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting application" });
  }
};

module.exports = {
  createCardApplication,
  getCardApplications,
  deleteCardApplication
};
