# Helpdesk Ticket Management System

A MERN Stack based Helpdesk Ticket Management System that allows users to create, manage, and track support tickets. The system automatically assigns tickets to available agents based on workload and supports ticket lifecycle management with optimistic locking.

## Features

### Ticket Management

* Create support tickets
* View all tickets
* View ticket details
* Update ticket status
* Add comments to tickets
* Track ticket history

### Smart Agent Assignment

* Automatic agent assignment based on current workload
* Agent capacity limits
* Queue management when all agents are at maximum capacity

### Ticket Workflow

Supported status transitions:

Open → In Progress → Resolved → Closed

Resolved → In Progress

Queued → Open

### Dashboard

* Ticket statistics
* Search tickets
* Filter by status
* Filter by priority
* Sort tickets
* Pagination support

### Optimistic Locking

* Prevents concurrent update conflicts
* Version-based ticket updates
* Returns conflict response when stale data is submitted

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* CSS3

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

---

## Project Structure

### Backend

backend/
├── models
│ ├── Ticket.js
│ └── Agent.js
├── controllers
│ └── ticketController.js
├── routes
│ └── ticketRoutes.js
├── services
│ ├── assignmentService.js
│ └── slaService.js
├── seed
│ └── seedAgents.js
└── index.js

### Frontend

frontend/
├── pages
│ ├── TicketList.jsx
│ ├── TicketDetail.jsx
│ └── CreateTicket.jsx
├── components
│ ├── TicketCard.jsx
│ ├── StatsBar.jsx
│ ├── Filters.jsx
│ ├── StatusDropdown.jsx
│ ├── CommentBox.jsx
│ └── ConflictModal.jsx
├── services
│ └── api.js
└── App.jsx

---

## Installation

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside backend:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

## API Endpoints

### Create Ticket

```http
POST /api/tickets
```

### Get Tickets

```http
GET /api/tickets
```

### Get Ticket By ID

```http
GET /api/tickets/:id
```

### Update Ticket Status

```http
PATCH /api/tickets/:id
```

### Add Comment

```http
POST /api/tickets/:id/comments
```

### Ticket Statistics

```http
GET /api/tickets/stats
```

---

## Assignment Logic

Agent capacities:

* Riya → 3 Tickets
* Karan → 4 Tickets
* Dev → 5 Tickets

If all agents reach maximum capacity, newly created tickets are placed in the Queue.

---

## Future Improvements

* Authentication & Authorization
* Email Notifications
* Real-Time Updates using Socket.IO
* SLA Monitoring
* Advanced Reporting
* File Attachments

---

## Author

Bhupendra Parmar

MERN Stack Developer
