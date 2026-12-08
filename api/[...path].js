const app = require('../backend/app');
const connectDB = require('../backend/config/db');

let databaseReady;

module.exports = async function apiHandler(req, res) {
  try {
    if (!databaseReady) {
      databaseReady = connectDB().catch((error) => {
        databaseReady = undefined;
        throw error;
      });
    }

    await databaseReady;
    return app(req, res);
  } catch (error) {
    console.error('API initialization failed:', error.message);
    return res.status(503).json({ message: 'The API is temporarily unavailable.' });
  }
};
