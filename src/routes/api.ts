import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "Wise Agent: Real Estate CRM Software | The Best CRM for ...", description: "Modern Wise Agent: Real Estate CRM Software | The Best CRM for ... app with enterprise quality.", quality: 'enterprise' });
});
export default api;
