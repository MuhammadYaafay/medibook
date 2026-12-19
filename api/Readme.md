# MediBook - Doctor Appointment System API

A RESTful API for managing doctor appointments, built with Node.js, Express, and MySQL. This API powers the MediBook platform, enabling patients to book appointments with doctors and administrators to manage the system.

## Features

- **User Authentication**: Secure JWT-based authentication system
- **Role-based Access Control**: Different access levels for patients, doctors, and administrators
- **Appointment Management**: Schedule, view, and manage medical appointments
- **Doctor Profiles**: Detailed doctor information and availability
- **Payment Integration**: Support for multiple payment gateways (Stripe, Razorpay)
- **Data Validation**: Input validation using express-validator
- **Environment Configuration**: Easy configuration using environment variables

## Tech Stack

- **Backend**: Node.js, Express
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Payment Processing**: Stripe, Razorpay
- **Security**: bcryptjs for password hashing, CORS, environment variables
- **Development**: Nodemon for hot-reloading

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone [repository-url]
   cd MediBook-Doctor_Appointment_System_API
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the root directory
   - Copy the contents from `.env.example` (if available) and update with your configuration
   - Required environment variables:
     ```
     PORT=5000
     DB_HOST=localhost
     DB_USER=your_db_user
     DB_PASS=your_db_password
     DB_NAME=medibook_db
     JWT_SECRET=your_jwt_secret
     JWT_EXPIRES_IN=30d
     STRIPE_SECRET_KEY=your_stripe_secret_key
     RAZORPAY_KEY_ID=your_razorpay_key_id
     RAZORPAY_SECRET=your_razorpay_secret
     ```

4. Database setup:
   - Create a MySQL database
   - Run database migrations:
     ```bash
     npx sequelize-cli db:migrate
     ```
   - (Optional) Seed initial data:
     ```bash
     npx sequelize-cli db:seed:all
     ```

## Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. The API will be available at `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh-token` - Refresh access token

### Admin
- `GET /api/admin/users` - Get all users (Admin only)
- `GET /api/admin/doctors` - Get all doctors
- `POST /api/admin/doctors` - Add a new doctor
- `PUT /api/admin/doctors/:id` - Update doctor information
- `DELETE /api/admin/doctors/:id` - Remove a doctor

### Doctors
- `GET /api/doctor/profile` - Get doctor profile
- `PUT /api/doctor/profile` - Update doctor profile
- `GET /api/doctor/appointments` - Get doctor's appointments
- `PUT /api/doctor/appointments/:id` - Update appointment status

### Appointments
- `GET /api/appointments` - Get all appointments (filterable)
- `POST /api/appointments` - Book a new appointment
- `GET /api/appointments/:id` - Get appointment details
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| PORT | Server port | No | 5000 |
| DB_HOST | Database host | Yes | - |
| DB_USER | Database user | Yes | - |
| DB_PASS | Database password | Yes | - |
| DB_NAME | Database name | Yes | - |
| JWT_SECRET | Secret for JWT signing | Yes | - |
| JWT_EXPIRES_IN | JWT expiration time | No | 30d |
| STRIPE_SECRET_KEY | Stripe API secret key | No | - |
| RAZORPAY_KEY_ID | Razorpay key ID | No | - |
| RAZORPAY_SECRET | Razorpay secret key | No | - |

## Error Handling

The API follows RESTful conventions for error responses:

```json
{
  "success": false,
  "message": "Error message",
  "error": {
    "code": "ERROR_CODE",
    "details": "Additional error details"
  }
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue in the GitHub repository or contact the maintainers.
