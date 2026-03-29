const express = require('express');
const router = express.Router();
const {
  getAllBookings, createBooking, searchByEmail,
  filterByEvent, getBookingById, updateBooking, deleteBooking
} = require('../controllers/bookingController');

router.get('/search', searchByEmail);   // MUST be before /:id
router.get('/filter', filterByEvent);   // MUST be before /:id

router.route('/').get(getAllBookings).post(createBooking);
router.route('/:id').get(getBookingById).put(updateBooking).delete(deleteBooking);

module.exports = router;