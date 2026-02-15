import mongoose, { Schema, models } from 'mongoose';

const OrderSchema = new Schema({
  name: String,
  company: String,
  budget: String,
  projectType: String,
  message: String,
  telegram: String,
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now },
});

export default models.Order || mongoose.model('Order', OrderSchema);
