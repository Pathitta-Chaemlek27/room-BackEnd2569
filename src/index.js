require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('../swagger-output.json');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const PORT = process.env.PORT || 3000;
const roomRoutes = require('./routes/room.route');
const userRoutes = require('./routes/user.route');
const bookingRoutes = require('./routes/booking.route');
const { version } = require('react');

app.use(bodyParser.json());

app.use('/images', express.static('images'));

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));
app.use('/rooms', roomRoutes);
app.use('/users', userRoutes);
app.use('/bookings', bookingRoutes);

app.get('/', (req, res) => {
  res.send({
    message: 'Welcome to the Room Booking API',
    version: version,
    endpoints: {
      documentation: `http://localhost:${PORT}/api-docs`,
      rooms: `http://localhost:${PORT}/rooms`,
      users: `http://localhost:${PORT}/users`,
      bookings: `http://localhost:${PORT}/bookings`
    }
  });
});

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'ไม่พบเส้นทาง API ที่ร้องขอ'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});