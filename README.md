# NeuroCode

An AI-powered online IDE by **Gaurav Singh** that lets you write, run, generate, and share code in 20+ programming languages — all from your browser.

![Homepage](Images/Homepage.png)

## Features

- Run code in 20+ languages (Python, JavaScript, C, C++, Java, C#, Rust, Go, TypeScript, Dart, Kotlin, Perl, Scala, Julia, Ruby, Swift, SQL, MongoDB, Verilog, HTML/CSS/JS)
- AI code generation and refactoring powered by Google Gemini
- Shareable code links with configurable expiry
- Secure authentication (email/password + Google OAuth)
- OTP-based email verification
- Dark/light theme support

## Architecture

![Diagram](Images/Diagram.png)

## Environment Variables

Create `.env` files in each service directory:

```dotenv
# Frontend
VITE_GEMINI_API_URL=
VITE_BACKEND_API_URL=
VITE_TEMP_SHARE_URL=        # same as TEMP_FILE_URL
VITE_RECAPTCHA_SITE_KEY=
VITE_GOOGLE_CLIENT_ID=

# Login (Backend/Login)
MONGO_URI=
JWT_SECRET=
PORT=
OTP_EMAIL_SERVICE=
OTP_EMAIL_USER=
OTP_EMAIL_PASS=
RECAPTCHA_SECRET_KEY=
GOOGLE_CLIENT_ID=           # same as VITE_GOOGLE_CLIENT_ID

# GenAI (Backend/Genai)
GEMINI_API_KEY=
GEMINI_MODEL=
GEMINI_MODEL_1=
JWT_SECRET=                 # same as Login
RECAPTCHA_SECRET_KEY=       # same as Login

# TempFile (Backend/TempFile)
REDIS_HOST=
REDIS_PASSWORD=
REDIS_PORT=6379
TEMP_FILE_URL=              # same as VITE_TEMP_SHARE_URL
JWT_SECRET=                 # same as Login
RECAPTCHA_SECRET_KEY=       # same as Login
```

## Tech Stack

**Frontend**
- React 19 + React Router 7
- Vite + TailwindCSS
- Monaco Editor (same engine as VS Code)
- Google OAuth + reCAPTCHA v3

**Backend — Login Service (Node.js)**
- Express + MongoDB (Mongoose)
- JWT authentication, bcrypt password hashing
- Nodemailer for OTP emails

**Backend — GenAI Service (Python)**
- Flask + Google Gemini API
- Streaming code generation and refactoring

**Backend — TempFile Service (Python)**
- Flask + Redis for temporary code sharing

## Screenshots

| Login | Register | Accounts |
|-------|----------|----------|
| ![Login](Images/Login.png) | ![Register](Images/Register.png) | ![Accounts](Images/Accounts.png) |

## License

MIT © Gaurav Singh
