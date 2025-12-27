require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { startEscalationJob } = require('./jobs/escalationCron');

// Import routes
const userRouter = require('./routes/userRoutes');
const serviceRouter = require('./routes/serviceRoutes');
const onCallRouter = require('./routes/onCallRoutes');
const incidentRouter = require('./routes/incidentRoutes')

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Start cron job
startEscalationJob();

// Routes

app.use('/api/users', userRouter);
app.use('/api/services', serviceRouter);
app.use('/api/oncall', onCallRouter);
app.use('/api/incidents', incidentRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
  console.log(`🔗 http://localhost:${PORT}`);
  console.log(`💚 Environment: ${process.env.NODE_ENV || 'development'}\n`);
});