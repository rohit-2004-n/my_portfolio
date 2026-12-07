const dns = require('node:dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const connectDB = require('./config/db');

dotenv.config();
 
const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));
app.use(express.json());

// Database
connectDB();

// Routes
app.use('/api/contact', require('./routes/contactRoutes'));

// Health check 
app.get('/', (req, res) => {
    res.send('Portfolio Backend is Running');
});
 
const PORT = process.env.PORT || 5000;  

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 
