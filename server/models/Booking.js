import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: String,
    service: String,
    driveMode: String,
    pickup: { type: String, required: true },
    drop: { type: String, required: true },
    date: { type: Date, required: true },
    returnDate: Date,
    car: String,
    passengers: Number,
    notes: String,
    status: {
      type: String,
      enum: ['Pending', 'Contacted', 'Confirmed', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Booking', schema);
