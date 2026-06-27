# LearnHub - Learning Management System

A full-featured, multi-role Learning Management System built with Angular 22. LearnHub is designed for educational institutions to manage courses, students, staff, assessments, grading, and fee payments — all from a single platform.

**Live Demo:** [https://wakadala-star.github.io/learning_management_system/](https://wakadala-star.github.io/learning_management_system/)

---

## Table of Contents

- [About The Project](#about-the-project)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [How To Use](#how-to-use)
- [Project Structure](#project-structure)
- [Attached Systems](#attached-systems)
- [Roadmap — What To Expect In Future Releases](#roadmap)
- [Contributing](#contributing)
- [Contact](#contact)

---

## About The Project

LearnHub is a frontend prototype of a modern Learning Management System. It supports four distinct user roles — **Admin**, **Staff (Teachers/Instructors)**, **Students**, and **Parents** — each with a dedicated dashboard, navigation, and feature set.

The platform handles course management, grading and assessments, quizzes and exams, fee management, and full user administration. All data is currently mocked on the frontend, making this a working prototype ready for backend integration.

> Pricing is displayed in **UGX (Ugandan Shillings)**, reflecting the target audience in East Africa.

---

## Key Features

### Authentication & Access
- Secure login with email/password
- User registration with validation
- Quick Demo Login buttons for instant access to any role
- Role-based route guards — users can only access their own dashboards
- Session persistence via localStorage

### Admin Dashboard
- Full user management (create, view, search, filter by role)
- Course management (create, edit, search, filter by category/status)
- Results and grade management across all students
- Fee tracking and payment history
- Quiz management and monitoring
- Revenue and enrollment analytics

### Staff Dashboard
- View assigned courses and enrolled students
- Grade students and manage assessment results
- Create and manage quizzes for assigned courses
- Track student performance

### Student Dashboard
- Browse and view enrolled courses
- View personal grades with progress tracking
- Take quizzes with timer and scoring
- View fee status and make payments (Mobile Money, Bank Transfer, Cash)
- Receive notifications

### Parent Dashboard
- Monitor children's academic progress
- View children's grades across all courses
- Track fee status and payment history
- Per-child breakdown of performance

### Landing Page
- Public-facing hero section and feature showcase
- Course categories and "How It Works" guide
- Testimonials carousel
- Pricing plans (Basic/Free, Pro, Enterprise)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Angular 22 |
| Language | TypeScript 6 |
| Styling | Tailwind CSS 4 |
| State Management | Angular Signals |
| Routing | Angular Router (Lazy-loaded) |
| Build Tool | Angular CLI + esbuild |
| Package Manager | npm |
| CI/CD | GitHub Actions → GitHub Pages |
| Deployment | GitHub Pages |

> **Note:** This is a frontend-only application with no backend. All data is mocked via Angular services and persisted in localStorage.

---

## Getting Started

### Prerequisites

- **Node.js** v22 or higher
- **npm** v11 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/wakadala-star/learning_management_system.git

# Navigate to the frontend directory
cd learning_management_system/frontend

# Install dependencies
npm install
```

### Development Server

```bash
npm start
```

Open your browser and navigate to `http://localhost:4200/`. The app reloads automatically on file changes.

### Build for Production

```bash
npm run build
```

The output will be in `frontend/dist/learning-management-system/browser/`.

### Run Tests

```bash
npm test
```

---

## How To Use

### Quick Demo Access

When you open the app, you'll see the landing page. Click **"Get Started"** or navigate to the login page. On the login page, use the **Quick Demo Login** buttons to instantly log in as any role:

| Role | What You Can Do |
|---|---|
| **Admin** | Manage all users, courses, grades, fees, quizzes, and view platform analytics |
| **Staff** | View assigned courses, grade students, create quizzes, track performance |
| **Student** | Browse courses, view grades, take quizzes, pay fees |
| **Parent** | Monitor children's grades, track fee payments, view academic progress |

### User Roles & Dashboards

After logging in, you'll be redirected to your role-specific dashboard. Each dashboard provides:

- **Overview stats** — key metrics at a glance
- **Quick actions** — shortcuts to common tasks
- **Sidebar navigation** — access to all modules for your role
- **Header** — search, notifications, and profile menu

### Navigating the System

- Use the **sidebar** to switch between modules (Courses, Results, Fees, Quizzes, Users)
- Use the **search bar** in each module to find specific records
- Use **filter dropdowns** to narrow results by status, category, or role
- Click **action buttons** (View, Edit, Delete, Pay) on table rows to interact with data

### Making Payments (Student/Parent)

1. Navigate to **Fees** in the sidebar
2. View outstanding balances and due dates
3. Click **"Pay Now"** on any unpaid fee
4. Select a payment method (MTN Mobile Money, Airtel Money, Bank Transfer, or Cash)
5. Enter the amount and confirm — the payment is recorded immediately

### Taking Quizzes (Student)

1. Navigate to **Quizzes** in the sidebar
2. Find an active quiz and click **"Start Quiz"**
3. Answer questions within the timer limit
4. Submit and view your score and feedback immediately

---

## Project Structure

```
learning_management_system/
├── .github/workflows/          # CI/CD pipelines (GitHub Actions)
│   ├── deploy.yml              # Build & deploy to GitHub Pages
│   └── static.yml              # Static content deployment
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   ├── guards/     # Auth & role-based route guards
│   │   │   │   ├── models/     # TypeScript interfaces & types
│   │   │   │   └── services/   # Auth & data services (mock)
│   │   │   ├── components/     # Shared components (landing, login, navbar, footer)
│   │   │   ├── layout/         # Dashboard layout (sidebar, header)
│   │   │   └── pages/
│   │   │       ├── admin/      # Admin dashboard & modules
│   │   │       ├── staff/      # Staff dashboard & modules
│   │   │       ├── student/    # Student dashboard & modules
│   │   │       └── parent/     # Parent dashboard & modules
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

---

## Attached Systems

LearnHub is designed as a modular platform. The following systems are integrated or planned:

### Currently Implemented

| System | Description |
|---|---|
| **User Management** | Full CRUD for users across 4 roles (Admin, Staff, Student, Parent) with search and filtering |
| **Course Management** | Create, view, and manage courses with categories, enrollment tracking, and instructor assignment |
| **Grading System** | Record and manage grades by assessment type (Quiz, Exam, Assignment, Project) with letter grades and percentages |
| **Fee Management** | Track tuition fees, payment history, and balances with support for multiple payment methods |
| **Quiz Engine** | Create quizzes with multiple-choice questions, timed attempts, auto-scoring, and attempt history |
| **Notification System** | In-app notifications with types (info, warning, success, error) and read/unread status |
| **Authentication** | Login, registration, role-based access control, and session persistence |

### Planned For Future Releases

| System | Description |
|---|---|
| **Backend API** | RESTful API with Node.js/Express or Django REST Framework |
| **Database** | PostgreSQL or MongoDB for persistent data storage |
| **Real-time Notifications** | WebSocket-based push notifications |
| **File Management** | Upload and manage course materials, assignments, and submissions |
| **Attendance Tracking** | Student attendance logging and reporting |
| **Discussion Forums** | Course-specific forums for student-teacher interaction |
| **Certificate Generation** | Auto-generate PDF certificates upon course completion |
| **Analytics Dashboard** | Advanced reporting with charts, trends, and exportable reports |
| **Email Integration** | Automated email notifications and reminders |
| **Mobile App** | Native or Flutter-based mobile application |

---

## Roadmap

Here's what to expect as the project evolves:

### Version 1.0 (Current)
- [x] Four role-based dashboards (Admin, Staff, Student, Parent)
- [x] User management with CRUD operations
- [x] Course management and enrollment
- [x] Grading and results system
- [x] Fee tracking and payment simulation
- [x] Quiz engine with timed attempts
- [x] Role-based authentication and route guards
- [x] Responsive UI with Tailwind CSS
- [x] GitHub Pages deployment via CI/CD

### Version 1.1 (Planned)
- [ ] Backend API integration (Node.js/Express)
- [ ] PostgreSQL database setup
- [ ] Real authentication with JWT tokens
- [ ] Persistent data storage
- [ ] File upload for course materials

### Version 1.2 (Planned)
- [ ] Attendance tracking module
- [ ] Discussion forums per course
- [ ] Email notifications (SMTP integration)
- [ ] Advanced analytics and reporting
- [ ] Export grades and reports to PDF/CSV

### Version 2.0 (Future)
- [ ] Mobile application (Flutter or Ionic)
- [ ] Real-time notifications via WebSockets
- [ ] Certificate generation (PDF)
- [ ] Multi-language support
- [ ] Payment gateway integration (Mobile Money APIs)
- [ ] Video conferencing integration for live classes

---

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## Contact

**Wakadala Mark**
- Email: wakadalamark@gmail.com
- GitHub: [wakadala-star](https://github.com/wakadala-star)
- Project: [learning_management_system](https://github.com/wakadala-star/learning_management_system)

---

<p align="center">Built with Angular 22 & Tailwind CSS</p>
