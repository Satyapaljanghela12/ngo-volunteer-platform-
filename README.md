# Volunteer-NGO Connect Platform

A comprehensive web platform connecting volunteers with NGOs for meaningful community service opportunities. Built with Next.js, MongoDB, and Socket.IO for real-time communication.

## 🌟 Features

### For Volunteers
- **Browse Opportunities**: Search and filter volunteer opportunities by category, location, and date
- **Apply to Events**: Submit applications with personalized messages
- **Track Applications**: Monitor application status (pending, accepted, rejected)
- **Real-time Chat**: Communicate directly with NGOs through integrated messaging
- **Impact Dashboard**: View personal statistics and upcoming events
- **Profile Management**: Update skills, availability, and personal information

### For NGOs
- **Post Opportunities**: Create and manage volunteer opportunities
- **Application Management**: Review, accept, or reject volunteer applications
- **Volunteer Management**: Track accepted volunteers and their activities
- **Real-time Messaging**: Chat with volunteers instantly
- **Analytics Dashboard**: View impact metrics and application trends
- **Profile Management**: Manage organization information and verification status

### Core Features
- **Real-time Messaging**: Socket.IO powered chat with typing indicators and read receipts
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **Data Persistence**: MongoDB for reliable data storage
- **Role-based Access**: Separate dashboards for volunteers and NGOs

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: MongoDB Atlas
- **Real-time**: Socket.IO
- **Authentication**: JWT, bcryptjs
- **Icons**: Lucide React

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- MongoDB Atlas account (free tier works)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/volunteer-ngo-connect.git
cd volunteer-ngo-connect
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your credentials:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority&appName=YourApp
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Important Notes:**
- Get your MongoDB URI from [MongoDB Atlas](https://cloud.mongodb.com/)
- URL-encode special characters in your password (e.g., `#` becomes `%23`)
- Generate a secure JWT secret: `openssl rand -base64 32`

### 4. Set Up MongoDB Atlas

1. Create a free account at [MongoDB Atlas](https://cloud.mongodb.com/)
2. Create a new cluster
3. Go to "Database Access" → Add a database user
4. Go to "Network Access" → Add your IP address (or allow access from anywhere for development)
5. Get your connection string from "Connect" → "Connect your application"

### 5. Run the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
volunteer-ngo-connect/
├── app/
│   ├── api/                    # API routes
│   │   ├── applications/       # Application management
│   │   ├── auth/              # Authentication (login, signup)
│   │   ├── conversations/     # Chat conversations
│   │   ├── messages/          # Chat messages
│   │   └── opportunities/     # Volunteer opportunities
│   ├── components/            # Shared components
│   ├── login/                 # Login page
│   ├── signup/                # Signup page
│   ├── volunteer/             # Volunteer dashboard
│   │   └── dashboard/
│   │       └── components/    # Volunteer dashboard components
│   ├── ngo/                   # NGO dashboard
│   │   └── dashboard/
│   │       └── components/    # NGO dashboard components
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Landing page
├── lib/
│   ├── auth.ts                # Authentication utilities
│   ├── mongodb.ts             # MongoDB connection
│   ├── socket.ts              # Socket.IO client
│   └── models/                # Data models
├── public/                    # Static assets
├── .env.local                 # Environment variables (not in git)
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── server.js                  # Custom server with Socket.IO
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🔐 Authentication

The platform uses JWT (JSON Web Tokens) for authentication:

1. **Signup**: Users register as either Volunteer or NGO
2. **Login**: Credentials are verified and JWT token is issued
3. **Protected Routes**: Token is stored in localStorage and sent with API requests
4. **Role-based Access**: Separate dashboards based on user type

## 💬 Real-time Messaging

Socket.IO enables real-time features:

- Instant message delivery
- Typing indicators
- Read receipts
- Unread message counts
- Auto-reconnection

## 📊 Database Schema

### Users Collection
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  userType: 'volunteer' | 'ngo',
  // Volunteer fields
  skills: [String],
  availability: String,
  // NGO fields
  registrationNumber: String,
  category: String,
  verificationStatus: String
}
```

### Opportunities Collection
```javascript
{
  ngoId: String,
  ngoName: String,
  title: String,
  description: String,
  category: String,
  location: String,
  startDate: Date,
  endDate: Date,
  volunteersNeeded: Number,
  volunteersApplied: Number,
  skills: [String]
}
```

### Applications Collection
```javascript
{
  opportunityId: String,
  opportunityTitle: String,
  volunteerId: String,
  volunteerName: String,
  volunteerEmail: String,
  volunteerSkills: [String],
  ngoId: String,
  ngoName: String,
  message: String,
  status: 'pending' | 'accepted' | 'rejected',
  appliedAt: Date
}
```

### Conversations Collection
```javascript
{
  conversationId: String,
  participants: [{
    userId: String,
    userName: String,
    userType: 'volunteer' | 'ngo'
  }],
  lastMessage: String,
  lastMessageTime: Date,
  unreadCount: { [userId]: Number }
}
```

### Messages Collection
```javascript
{
  conversationId: String,
  senderId: String,
  senderName: String,
  senderType: 'volunteer' | 'ngo',
  receiverId: String,
  receiverName: String,
  receiverType: 'volunteer' | 'ngo',
  message: String,
  timestamp: Date,
  read: Boolean
}
```

## 🎨 UI Components

- **Landing Page**: Hero section, features, how it works, testimonials
- **Authentication**: Login and signup forms with validation
- **Volunteer Dashboard**: Opportunities, applications, chat, profile, impact stats
- **NGO Dashboard**: Post opportunities, manage applications, volunteers, messaging, analytics
- **Real-time Chat**: Full-featured messaging interface

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set these in your deployment platform:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: A secure random string

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Known Issues

- Socket.IO requires custom server (using `server.js`)
- Must use `npm run dev` instead of `next dev` for Socket.IO to work

## 📞 Support

For support, email your-email@example.com or open an issue on GitHub.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- MongoDB for the database platform
- Socket.IO for real-time capabilities
- Tailwind CSS for the styling system
- Lucide for the beautiful icons

## 📸 Screenshots

### Landing Page
![Landing Page](screenshots/landing.png)

### Volunteer Dashboard
![Volunteer Dashboard](screenshots/volunteer-dashboard.png)

### NGO Dashboard
![NGO Dashboard](screenshots/ngo-dashboard.png)

### Real-time Chat
![Chat Interface](screenshots/chat.png)

---

Made with ❤️ for connecting volunteers with meaningful opportunities
