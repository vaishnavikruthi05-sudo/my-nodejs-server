// server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();
console.log('MONGODB_URI:', process.env.MONGODB_URI);
console.log('JWT_SECRET:', process.env.JWT_SECRET);
console.log('PORT:', process.env.PORT);

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes (matching your exact names)
console.log('🔍 Loading auth route...');
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);
console.log('✅ Auth route loaded');

console.log('🔍 Loading campaign route...');
const campaignRoutes = require('./routes/campaign');
app.use('/api/campaigns', campaignRoutes);
console.log('✅ Campaign route loaded');

console.log('🔍 Loading donation route...');
const donationRoutes = require('./routes/donation');
app.use('/api/donations', donationRoutes);
console.log('✅ Donation route loaded');

console.log('🔍 Loading user route...');
const userRoutes = require('./routes/user');
app.use('/api/users', userRoutes);
console.log('✅ User route loaded');

// Error handler middleware (make sure errorHandler.js is correct)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));



