const Booking = require('../models/Booking');

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json({ success: true, data: booking });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

exports.searchByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'Email query required' });
    const bookings = await Booking.find({ email: { $regex: email, $options: 'i' } });
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.filterByEvent = async (req, res) => {
  try {
    const { event } = req.query;
    if (!event) return res.status(400).json({ success: false, message: 'Event query required' });
    const bookings = await Booking.find({ event: { $regex: event, $options: 'i' } });
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.status(200).json({ success: true, data: booking });
  } catch (err) { res.status(400).json({ success: false, message: 'Invalid ID format' }); }
};

exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.status(200).json({ success: true, data: booking });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
};

exports.deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.status(200).json({ success: true, message: 'Booking cancelled successfully' });
  } catch (err) { res.status(400).json({ success: false, message: 'Invalid ID format' }); }
};