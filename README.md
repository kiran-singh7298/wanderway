# WanderWay – Explore Incredible India 🇮🇳

WanderWay is a full-stack travel and tourism web application designed to help users explore popular destinations across India, discover travel packages, save their favourite places, and manage their travel bookings.

The application provides a user-friendly interface with secure authentication and a backend connected to a MySQL database.

## 🌍 Features

- **User Authentication:** Register and log in securely using password hashing and JWT authentication.
- **Explore Destinations:** Browse destinations with details, pricing, ratings, and categories.
- **Search and Filter:** Find destinations using search and category filters.
- **Wishlist Management:** Add and remove favourite destinations.
- **Travel Booking:** Book trips by providing travel details.
- **My Bookings:** View previously submitted bookings.
- **Booking Cancellation:** Cancel pending bookings.
- **Contact Us:** Submit messages through the contact form.
- **Responsive Design:** User-friendly interface for different screen sizes.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Axios
- React Router
- Lucide React

### Backend
- Node.js
- Express.js
- REST APIs
- JSON Web Token (JWT)
- bcryptjs

### Database
- MySQL
- MySQL2

### Development Tools
- Visual Studio Code
- Git and GitHub
- MySQL Workbench
- Postman (for API testing)

## 📁 Project Structure

```text
wanderway/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookingRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── destinationRoutes.js
│   │   └── wishlistRoutes.js
│   ├── server.js
│   └── package.json
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kiran-singh7298/wanderway.git
```

### 2. Navigate to the Project

```bash
cd wanderway
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add your own database credentials and JWT secret:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=wanderway_db
DB_PORT=3306
JWT_SECRET=your_private_secret
PORT=5000
```

Never upload your actual `.env` file or share your database password and JWT secret publicly.

### 6. Set Up the Database

- Install and start MySQL Server.
- Create a database named `wanderway_db`.
- Create the required tables: `users`, `destinations`, `bookings`, `wishlist`, and `contact_messages`.
- Configure the database connection using the environment variables above.

### 7. Start the Backend

Open a terminal inside the `backend` folder:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 8. Start the Frontend

Open another terminal in the main project folder:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected API routes verify user tokens.
- Environment variables are used for sensitive configuration.
- Users can access their own bookings and wishlist.

## 🎯 Project Objective

The objective of WanderWay is to develop a practical full-stack web application while learning frontend development, backend API development, database integration, authentication, and CRUD operations.

## 👩‍💻 Author

**Kiran Kumari**

GitHub: [kiran-singh7298](https://github.com/kiran-singh7298)

## 📌 Repository

[WanderWay – GitHub](https://github.com/kiran-singh7298/wanderway)