# HelpDeskPro - Ticket Management System

HelpDeskPro is a web application built with Next.js and TypeScript for managing technical support tickets. It provides a centralized system for clients to create tickets and agents to manage and respond to them, with automated email notifications and scheduled reminders.

## Description

HelpDeskPro solves the common problems in technical support management:
- Centralized ticket registry
- Clear tracking of ticket status (open, in progress, resolved, closed)
- Priority management and reminders for agents
- Automated email notifications for key events
- Role-based access control (clients and agents)

## Features

- **Ticket Management**: Create, view, update status, and close tickets
- **Comments System**: Threaded comments for communication between clients and agents
- **Role-Based Access**: Separate views and permissions for clients and agents
- **Email Notifications**: Automatic emails for ticket creation, agent responses, and ticket closure
- **Automated Reminders**: Daily cron job to remind agents about unresponded tickets
- **Modern UI**: Responsive design with reusable components

## Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** >= 20.9.0
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Gmail account** with App Password enabled (for email notifications)

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# MongoDB Connection
MONGODB_URI=your_mongodb_connection_string

# Email Configuration (Gmail)
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_app_password

# Application URL (optional)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Setting up Gmail App Password

1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Generate an App Password for "Mail"
4. Use the generated password in `MAIL_PASS`

## Installation and Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd help-desk-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.local.example` to `.env.local` (if exists)
   - Add your MongoDB URI and email credentials

4. **Set up MongoDB**
   - Create a database named `helpDesk` (or your preferred name)
   - Create a `users` collection
   - Import initial users data (see Database Setup below)

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open the application**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Database Setup

### Initial Users

You need to create at least one user in the `users` collection with the following structure:

```json
{
  "username": "your_username",
  "password": "your_password",
  "name": "Your Name",
  "email": "your_email@example.com",
  "cc": "your_document_id",
  "role": "client" or "agent",
  "isActive": true
}
```

**Note**: Passwords are stored in plain text for this demo. In production, use bcrypt for hashing.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/                # API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── tickets/        # Ticket CRUD operations
│   │   └── comments/       # Comment operations
│   ├── client-panel/       # Client dashboard
│   ├── agent-panel/        # Agent dashboard
│   └── page.tsx            # Login page
├── components/             # Reusable UI components
│   ├── Button.tsx
│   ├── Badge.tsx
│   ├── TicketCard.tsx
│   ├── Modal.tsx
│   └── ...
├── context/                # React Context (Auth)
├── database/
│   └── models/             # Mongoose models
├── helpers/                # Utility functions
├── lib/                    # Core libraries
│   ├── database.ts         # MongoDB connection
│   ├── email.ts            # Email service
│   ├── emailTemplates/     # Email templates
│   └── cronJobs/           # Scheduled tasks
├── schemas/                # Yup validation schemas
└── services/               # Axios API services
```

## Main Flows

### 1. Ticket Creation (Client)

Clients can create new tickets through the client panel:

1. Log in as a client
2. Click "Create New Ticket" button
3. Fill in the form (title, description, priority)
4. Submit the ticket
5. Receive email confirmation

![Create Ticket](./createticket.png)

### 2. Ticket Management (Agent)

Agents can view, filter, and manage all tickets:

1. Log in as an agent
2. View dashboard with ticket statistics
3. Filter tickets by status and priority
4. Click "View Details" to see ticket information
5. Update status/priority or add comments
6. Close tickets when resolved

![Ticket Management](./ticketmanage.png)

### 3. Comments and Communication

Both clients and agents can add comments to tickets:

1. Open ticket details modal
2. View existing comments in chronological order
3. Add new comments
4. Edit or delete own comments (only author)
5. Receive email notifications when agents respond

![Comments View](./commentsview.png)

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Tickets
- `GET /api/tickets` - List tickets (with optional filters)
- `POST /api/tickets` - Create new ticket
- `GET /api/tickets/[id]` - Get ticket by ID
- `PUT /api/tickets/[id]` - Update ticket (status, priority)

### Comments
- `GET /api/comments?ticketId=...` - Get comments for a ticket
- `POST /api/comments` - Create new comment
- `PUT /api/comments/[id]` - Update comment (author only)
- `DELETE /api/comments/[id]` - Delete comment (author only)

## Email Notifications

The system automatically sends emails in the following scenarios:

1. **Ticket Created**: Client receives confirmation email
2. **Agent Response**: Client receives email when agent comments
3. **Ticket Closed**: Client receives closure notification
4. **Daily Reminders**: Agents receive daily email with unresponded tickets list

## Cron Jobs

A scheduled task runs daily at 9:00 AM to:
- Detect tickets without agent response
- Send reminder emails to all active agents
- Include list of pending tickets with details

## Technologies Used

- **Next.js 16.0.8** - React framework
- **TypeScript** - Type safety
- **MongoDB + Mongoose** - Database
- **Axios** - HTTP client
- **Yup** - Form validation
- **Nodemailer** - Email service
- **Node-cron** - Scheduled tasks
- **React Context API** - State management
- **SweetAlert2** - Alert modals
- **React Toastify** - Toast notifications
- **CSS Modules** - Component styling

## Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Error Handling

- All API routes include try/catch blocks
- User-friendly error messages displayed via toasts/alerts
- Form validation with Yup schemas
- Protected routes based on user roles
- Graceful error handling for network failures

## Validation

- **Tickets**: Title (5-200 chars), Description (min 10 chars), Priority required
- **Comments**: Message (1-2000 chars), required fields
- **Authentication**: Username (min 3 chars), Password (min 6 chars)
- **Business Rules**: Only agents can update ticket status, only comment authors can edit/delete

## Coder Information

- **Name**: Susana Gutiérrez Callejas
- **Clan**: Gosling
- **Email**: susigc0304@gmail.com
- **Document ID**: 1020490923

## License

This project is part of a performance test and is not intended for production use.
