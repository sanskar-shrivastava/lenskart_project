# Lenskart Incident Management System

A full-stack incident management and alerting system designed for handling service incidents with automated escalation and on-call scheduling. Built with a Node.js backend and React frontend for comprehensive incident tracking and management.

## Features

- **Incident Management**: Create, acknowledge, and resolve incidents with unique IDs
- **Automated Escalation**: Escalates unacknowledged incidents to higher-level responders after 5 minutes
- **On-Call Scheduling**: Assigns incidents to currently on-call personnel based on schedules
- **Alert Notifications**: Sends alerts to assigned users (console logs, extensible to email/SMS)
- **Service-Based Organization**: Organizes incidents by services with custom escalation policies
- **RESTful API**: Full CRUD operations for users, services, incidents, and schedules
- **Health Monitoring**: Built-in health check endpoint
- **Interactive Dashboard**: React-based frontend for real-time incident monitoring and management

## System Architecture

The application is a full-stack web application consisting of:

- **Backend**: Node.js/Express server providing RESTful APIs, handling business logic, database operations, and automated escalation jobs
- **Frontend**: React application built with Vite, offering an intuitive user interface for incident management
- **Database**: MongoDB for data persistence
- **Communication**: RESTful API calls between frontend and backend

```
lenskart_project/
├── README.md
├── package.json          # Backend dependencies
├── src/                  # Backend source code
│   ├── server.js
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── jobs/
└── frontend/             # Frontend React application
    ├── package.json      # Frontend dependencies
    ├── vite.config.js
    ├── index.html
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   ├── api/
    │   │   └── axios.js  # API client configuration
    │   ├── components/
    │   │   ├── Dashboard.jsx
    │   │   ├── IncidentList.jsx
    │   │   ├── OnCallSchedule.jsx
    │   │   ├── ServiceManagement.jsx
    │   │   └── UserManagement.jsx
    │   └── assets/
    └── public/
```

## Backend Architecture

The backend follows a modular MVC architecture:

```
src/
├── server.js              # Main application entry point
├── config/
│   └── db.js             # MongoDB connection configuration
├── controllers/          # Request handlers for API endpoints
│   ├── incidentController.js
│   ├── onCallController.js
│   ├── serviceController.js
│   └── userController.js
├── models/               # Mongoose schemas for data persistence
│   ├── Incident.js
│   ├── OnCallSchedule.js
│   ├── Service.js
│   └── User.js
├── routes/               # Express route definitions
│   ├── incidentRoutes.js
│   ├── onCallRoutes.js
│   ├── serviceRoutes.js
│   └── userRoutes.js
├── services/             # Business logic and external integrations
│   ├── alertService.js   # Alert notification service
│   └── escalationService.js # Escalation logic
└── jobs/                 # Background jobs and cron tasks
    └── escalationCron.js # Automated escalation checker
```

## Frontend Architecture

The frontend is a modern React application built with Vite for fast development and optimized production builds. It provides an interactive dashboard for managing incidents, users, services, and on-call schedules.

### Frontend Structure

```
frontend/src/
├── App.jsx               # Main application component with routing
├── main.jsx              # Application entry point
├── api/
│   └── axios.js          # Axios configuration for API calls
├── components/           # Reusable React components
│   ├── Dashboard.jsx     # Main dashboard with overview
│   ├── IncidentList.jsx  # Incident management interface
│   ├── OnCallSchedule.jsx # On-call schedule management
│   ├── ServiceManagement.jsx # Service configuration
│   └── UserManagement.jsx # User management interface
├── assets/               # Static assets (images, styles)
└── App.css               # Global styles
```

### Key Frontend Features

- **Dashboard**: Overview of active incidents, recent activities, and system status
- **Incident Management**: View, acknowledge, and resolve incidents with real-time updates
- **User Management**: CRUD operations for system users with escalation levels
- **Service Management**: Configure services and their escalation policies
- **On-Call Scheduling**: Manage on-call rotations and assignments
- **Responsive Design**: Mobile-friendly interface for on-the-go incident management

## Technologies Used

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Scheduling**: node-cron for background tasks
- **Utilities**: dayjs for date handling, uuid for unique IDs
- **Middleware**: CORS for cross-origin requests, dotenv for environment variables

### Frontend
- **Framework**: React 18 with Hooks
- **Build Tool**: Vite for fast development and building
- **Routing**: React Router DOM for client-side navigation
- **HTTP Client**: Axios for API communication
- **Styling**: CSS modules and global styles
- **Linting**: ESLint for code quality

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or remote connection)
- npm or yarn package manager

### Backend Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd lenskart_project
   ```

2. **Install backend dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/lenskart_incidents
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB**:
   Ensure MongoDB is running on your system.

5. **Run the backend server**:
   ```bash
   npm run dev
   ```
   The backend will start on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install frontend dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173` (default Vite port)

### Running the Full Application

1. Ensure MongoDB is running
2. Start the backend server: `npm run dev` (from root directory)
3. Start the frontend server: `cd frontend && npm run dev`
4. Access the application at `http://localhost:5173`

## API Endpoints

```
src/
├── server.js              # Main application entry point
├── config/
│   └── db.js             # MongoDB connection configuration
├── controllers/          # Request handlers for API endpoints
│   ├── incidentController.js
│   ├── onCallController.js
│   ├── serviceController.js
│   └── userController.js
├── models/               # Mongoose schemas for data persistence
│   ├── Incident.js
│   ├── OnCallSchedule.js
│   ├── Service.js
│   └── User.js
├── routes/               # Express route definitions
│   ├── incidentRoutes.js
│   ├── onCallRoutes.js
│   ├── serviceRoutes.js
│   └── userRoutes.js
├── services/             # Business logic and external integrations
│   ├── alertService.js   # Alert notification service
│   └── escalationService.js # Escalation logic
└── jobs/                 # Background jobs and cron tasks
    └── escalationCron.js # Automated escalation checker
```

## Technologies Used

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Scheduling**: node-cron for background tasks
- **Utilities**: dayjs for date handling, uuid for unique IDs
- **Middleware**: CORS for cross-origin requests, dotenv for environment variables

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd lenskart_project
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/lenskart_incidents
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB**:
   Ensure MongoDB is running on your system.

5. **Run the application**:
   - Development mode: `npm run dev`
   - Production mode: `npm start`

The server will start on `http://localhost:5000`

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create a new service
- `GET /api/services/:id` - Get service by ID
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### On-Call Schedules
- `GET /api/oncall` - Get all schedules
- `POST /api/oncall` - Create a new schedule
- `GET /api/oncall/:id` - Get schedule by ID
- `PUT /api/oncall/:id` - Update schedule
- `DELETE /api/oncall/:id` - Delete schedule

### Incidents
- `GET /api/incidents` - Get all incidents
- `POST /api/incidents` - Create a new incident
- `GET /api/incidents/:id` - Get incident by ID
- `PUT /api/incidents/:id/acknowledge` - Acknowledge incident
- `PUT /api/incidents/:id/resolve` - Resolve incident

### Health Check
- `GET /health` - Application health status

## Database Schema

### User
- `name`: String (required)
- `email`: String (required, unique)
- `phone`: String
- `escalationLevel`: Number (1-3, default: 1)

### Service
- `name`: String (required, unique)
- `description`: String
- `escalationPolicy`: Array of User references

### OnCallSchedule
- `serviceId`: Service reference (required)
- `userId`: User reference (required)
- `startTime`: Date (required)
- `endTime`: Date (required)

### Incident
- `incidentId`: String (auto-generated, unique)
- `serviceId`: Service reference (required)
- `title`: String (required)
- `description`: String
- `assignedTo`: User reference (required)
- `status`: Enum ('TRIGGERED', 'ACKNOWLEDGED', 'RESOLVED')
- `escalationLevel`: Number (default: 1)
- `acknowledgedAt`: Date
- `resolvedAt`: Date

## Incident Flow

1. **Incident Creation**:
   - API receives incident details (serviceId, title, description)
   - System finds current on-call user for the service
   - Creates incident record assigned to on-call user
   - Sends immediate alert to assigned user

2. **Escalation Process**:
   - Cron job runs every minute checking for unacknowledged incidents
   - If incident remains 'TRIGGERED' for 5+ minutes, escalates to next user in service's escalation policy
   - Sends alert to new assignee
   - Continues until acknowledged or max escalation level reached

3. **Acknowledgment**:
   - User acknowledges incident via API
   - Status changes to 'ACKNOWLEDGED'
   - Escalation stops

4. **Resolution**:
   - User resolves incident via API
   - Status changes to 'RESOLVED'
   - Process complete

## Development

### Backend Development
- Use `npm run dev` for development with auto-restart
- All API responses follow `{ success: boolean, data?: any, error?: string }` format
- Error handling middleware catches and logs server errors
- Console logs provide detailed incident and escalation tracking

### Frontend Development
- Use `npm run dev` in the frontend directory for hot-reload development
- Components are built with React Hooks for state management
- Axios is configured for seamless API communication with the backend
- ESLint ensures code quality and consistency

### Full-Stack Development Workflow
1. Backend provides RESTful APIs for data operations
2. Frontend consumes APIs through configured Axios instance
3. Real-time incident updates can be implemented with WebSocket integration (future enhancement)
4. CORS is enabled for cross-origin requests during development

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly (both backend and frontend)
5. Submit a pull request

## License

ISC