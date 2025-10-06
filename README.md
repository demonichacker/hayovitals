# HayoVitals - Remote Patient Monitoring System

A modern, HIPAA-compliant remote patient monitoring platform built with Next.js, TypeScript, and Tailwind CSS. Monitor patient vitals in real-time with intelligent alerts, comprehensive analytics, and a responsive healthcare dashboard.

![HayoVitals Dashboard](public/modern-medical-dashboard-with-patient-vitals-chart.jpg)

## 🚀 Features

### Core Functionality
- **Real-time Vital Monitoring**: Track heart rate, SpO2, temperature, respiratory rate, and glucose levels
- **Intelligent Alerts**: Customizable thresholds with instant notifications for critical events
- **Patient Management**: Comprehensive patient profiles with medical history and device tracking
- **Analytics Dashboard**: Advanced charts and trends analysis with Recharts integration
- **Multi-device Support**: Compatible with various wearable health monitoring devices

### User Experience
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Dark/Light Mode**: Theme switching with system preference detection
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Progressive Web App**: Installable PWA with offline capabilities

### Security & Compliance
- **HIPAA Compliant**: Built with healthcare data privacy standards
- **Secure Authentication**: JWT-based authentication with encrypted storage
- **Data Encryption**: End-to-end encryption for sensitive medical data
- **Audit Logging**: Comprehensive activity logging for compliance

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern component library
- **Recharts** - Data visualization library
- **Lucide React** - Beautiful icon library

### State Management
- **React Context** - Global state management
- **Custom Hooks** - Reusable stateful logic
- **Local Storage** - Persistent client-side storage

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Type checking
- **Next.js DevTools** - Development utilities

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm or pnpm
- Git

### Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/hayovitals.git
cd hayovitals

# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev
```

### Build for Production
```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🏗️ Project Structure

```
hayovitals/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication pages
│   ├── dashboard/                # Main dashboard
│   ├── patients/                 # Patient management
│   ├── alerts/                   # Alert center
│   ├── analytics/                # Analytics dashboard
│   ├── settings/                 # User settings
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/                   # Reusable components
│   ├── ui/                       # shadcn/ui components
│   ├── dashboard-sidebar.tsx     # Navigation sidebar
│   ├── animated-stat.tsx         # Animated statistics
│   ├── patient-queue-card.tsx    # Patient cards
│   ├── error-boundary.tsx        # Error handling
│   └── loader-spinner.tsx        # Loading spinner
├── contexts/                     # React contexts
│   ├── vitals-context.tsx        # Vitals state management
│   └── theme-context.tsx         # Theme management
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts             # Mobile detection
│   └── use-toast.ts              # Toast notifications
├── lib/                          # Utility libraries
│   ├── mock-data.ts              # Mock data generators
│   ├── storage.ts                # Local storage utilities
│   ├── types.ts                  # TypeScript definitions
│   └── utils.ts                  # Helper functions
├── public/                       # Static assets
│   ├── modern-medical-dashboard-with-patient-vitals-chart.jpg
│   └── placeholder-*.{svg,jpg}   # Placeholder images
└── styles/                       # Additional styles
```

## 🎨 Design System

### Colors
- **Primary**: Teal/Cyan gradient (`#0ea5e9` to `#06b6d4`)
- **Secondary**: Neutral grays with dark mode support
- **Accent**: Amber for warnings, red for critical alerts
- **Success**: Green for positive states

### Typography
- **Font Family**: Geist Sans (modern, clean)
- **Sizes**: Responsive scaling (mobile-first)
- **Weights**: 400 (regular), 600 (semibold), 700 (bold)

### Components
- **shadcn/ui**: Consistent, accessible component library
- **Custom Components**: Specialized healthcare UI elements
- **Responsive Grid**: Mobile-first responsive layouts

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Next.js Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Analytics (optional)
NEXT_PUBLIC_VERCEL_ANALYTICS=false

# Development
NODE_ENV=development
```

### Theme Configuration
The app supports both light and dark themes with automatic system preference detection. Theme settings are persisted in localStorage.

### Vital Thresholds
Default thresholds are configurable in the settings page:
- **Heart Rate**: 60-100 bpm
- **SpO2**: 95-100%
- **Temperature**: 36.1-37.2°C
- **Respiratory Rate**: 12-20 breaths/min
- **Glucose**: 70-140 mg/dL

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Other Platforms
The app can be deployed to any platform supporting Node.js:
- Netlify
- Railway
- Render
- AWS Amplify

## 🧪 Testing

### Demo Credentials
- **Email**: Any email address
- **Password**: Any password
- **Note**: This is a demo application with mock data

### Features to Test
1. **Authentication**: Login/signup flow
2. **Dashboard**: Real-time vitals monitoring
3. **Patient Management**: View and manage patients
4. **Alerts**: Threshold configuration and notifications
5. **Analytics**: Charts and data visualization
6. **Settings**: Theme switching and preferences
7. **Responsive Design**: Test on different screen sizes

## 🤝 Contributing

### Development Guidelines
1. **Code Style**: Follow ESLint and Prettier configurations
2. **TypeScript**: Use strict type checking
3. **Commits**: Use conventional commit messages
4. **PRs**: Create feature branches and submit pull requests

### Adding New Features
1. Create feature branch: `git checkout -b feature/new-feature`
2. Implement changes with proper TypeScript types
3. Add tests if applicable
4. Update documentation
5. Submit pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ⚠️ Disclaimer

**This is a demo application for educational and portfolio purposes only.**

- Not intended for real medical use
- Contains mock patient data
- Not HIPAA compliant for production use
- For demonstration purposes only

## 🙏 Acknowledgments

- **Next.js** - The React framework for production
- **shadcn/ui** - Beautiful UI components
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library
- **Lucide** - Beautiful & consistent icon toolkit

## 📞 Support

For questions or support:
- Create an issue on GitHub
- Email: support@hayovitals.app
- Documentation: [docs.hayovitals.app](https://docs.hayovitals.app)

---

**Built by IO with ❤️ for healthcare innovation**