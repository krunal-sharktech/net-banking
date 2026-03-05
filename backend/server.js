const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');



dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use("/api/open-account", require("./src/routes/openAccountRoutes"));
app.use("/api/mortgage-applications", require("./src/routes/mortgageRoutes"));
app.use('/api/sliders', require('./src/routes/sliderRoutes'));
app.use('/api/services', require('./src/routes/serviceRoutes'));
app.use('/api/accounts', require('./src/routes/accountRoutes'));
app.use('/api/loan', require('./src/routes/loanRoutes'));
app.use('/api/credit-cards', require('./src/routes/creditCardRoutes'));
app.use("/api/card-applications", require('./src/routes/cardApplicationRoutes'));
app.use('/api/blogs', require('./src/routes/blogRoutes'));
app.use('/api/pages', require('./src/routes/pageRoutes'));
app.use('/api/contacts', require('./src/routes/contactRoutes'));
app.use('/api/settings', require('./src/routes/settingsRoutes'));
app.use('/api/case-studies', require('./src/routes/caseStudyRoutes'));
// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Banking API Server Running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});