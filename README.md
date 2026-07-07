# AI Smart Notes & Weather Dashboard

AI Smart Notes & Weather Dashboard is a full-stack web application designed to simplify note management while enhancing productivity through artificial intelligence and real-time weather information. The application enables users to securely manage personal notes, receive AI-powered writing assistance, and stay updated with current weather conditions and forecasts. Built using a modern technology stack including Next.js, TypeScript, Tailwind CSS, RTK Query, Node.js, Express.js, and MySQL, the project demonstrates best practices in full-stack development, REST API design, authentication, and third-party API integration.

The application combines traditional CRUD functionality with AI capabilities to provide a smarter user experience. Users can create, edit, organize, and delete notes while leveraging Google Gemini AI to summarize content, improve writing quality, generate note titles, and receive personalized weather recommendations. Weather information is retrieved through the OpenWeather API, providing current conditions and multi-day forecasts. The backend follows an MVC architecture with secure JWT authentication, Google OAuth, and Passkey (WebAuthn) support, while RTK Query efficiently manages API communication, caching, and state on the frontend.

---

## Features

### Authentication
- Secure user registration and login
- JWT-based authentication
- Google OAuth login
- Passkey (WebAuthn) authentication
- Protected API routes

### Notes Management
- Create, read, update, and delete notes
- Search notes by title
- Responsive note management interface
- Secure user-specific data access

### AI Features
- AI-powered note summarization
- Grammar and writing improvement
- Automatic title generation
- Personalized weather recommendations using AI

### Weather
- Search weather by city
- Current weather conditions
- 5-day weather forecast
- Weather statistics including temperature, humidity, wind speed, and pressure
- AI-generated weather advice

### Performance & Security
- RTK Query for efficient API caching and state management
- Optimized REST APIs with proper status codes and error handling
- Secure password hashing using bcrypt
- JWT middleware for authorization
- Modular MVC backend architecture

---

## Modules

### Module 1 – Authentication
Provides secure user authentication through traditional email/password login, Google OAuth, and Passkey authentication. User sessions are managed using JWT, ensuring secure access to protected resources.

### Module 2 – Notes Management
Allows authenticated users to perform complete CRUD operations on personal notes. Users can create, edit, delete, search, and manage their notes efficiently with a clean and responsive interface.

### Module 3 – Weather & AI Assistant
Displays real-time weather information and forecasts using the OpenWeather API. Users can also utilize AI-powered features to summarize notes, improve writing quality, generate meaningful titles, and receive intelligent weather-based recommendations.

---

## Key Highlights

- Full-stack application using Next.js and Express.js
- Modern responsive UI with Tailwind CSS
- Type-safe frontend with TypeScript
- State management using Redux Toolkit and RTK Query
- MySQL database integration
- Secure authentication with JWT, Google OAuth, and Passkeys
- AI integration using Google Gemini API
- Weather integration using OpenWeather API
- RESTful API development
- MVC architecture
- API optimization and efficient data fetching
- Clean, scalable, and modular project structure
