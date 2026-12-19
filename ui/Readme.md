# MediBook - Doctor Appointment System FrontEnd

A modern, responsive web application for managing doctor appointments, built with Next.js, TypeScript, and Tailwind CSS.

## ✨ Features

- **User Authentication** - Secure login and registration system
- **Appointment Booking** - Easy scheduling of doctor appointments
- **Doctor Profiles** - Detailed information about healthcare providers
- **Admin Dashboard** - Manage users, appointments, and system settings
- **Responsive Design** - Works on desktop and mobile devices
- **Dark Mode** - Built-in dark theme support

## 🚀 Tech Stack

- **Frontend**: Next.js 13+ with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: React Context API
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **UI Components**: Radix UI Primitives
- **Date Handling**: date-fns

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/MuhammadYaafay/DoctorAppointment_UI.git
   cd DoctorAppointment_UI
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add the required environment variables (check `.env.example` if available).

4. Run the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
.
├── app/                    # App router pages and layouts
│   ├── about/             # About page
│   ├── admin/             # Admin dashboard
│   ├── appointments/      # Appointment management
│   ├── contact/           # Contact page
│   ├── doctor-panel/      # Doctor's dashboard
│   ├── doctors/           # Doctors listing and profiles
│   └── login/             # Authentication pages
├── components/            # Reusable UI components
├── public/                # Static files
├── styles/                # Global styles
└── utils/                 # Utility functions
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run linter

## 🌐 Environment Variables

Create a `.env.local` file in the root directory and add the following variables:

```env
NEXT_PUBLIC_API_URL=your_api_url_here
# Add other environment variables as needed
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by [Muhammad Yaafay](https://github.com/MuhammadYaafay)
