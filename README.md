My Travel Journal

A full-stack travel journal web application where users can create, view, review, and manage travel listings with secure authentication.

This project is built using Node.js, Express, MongoDB, Passport.js, and EJS following MVC architecture.
Live Link: https://my-travel-journal-ldo4.onrender.com

🛠 Tech Stack
Backend

Node.js

Express.js

MongoDB (MongoDB Atlas)

Mongoose

Authentication & Security

Passport.js

Passport-Local

Express-Session

connect-mongo (Session Store)

bcrypt / passport-local-mongoose

Frontend

EJS (Server-Side Rendering)

EJS-Mate (Layout support)

HTML, CSS

Static assets via Express

Utilities & Middleware

dotenv (Environment Variables)

method-override

connect-flash

Custom Error Handling

🚀 Features

✅ User Authentication (Signup / Login / Logout)
✅ Session-based authentication with Passport
✅ Create, edit, and delete travel listings
✅ Add and delete reviews on listings
✅ Flash messages for success & error feedback
✅ Protected routes for logged-in users
✅ MongoDB Atlas session storage
✅ Custom error handling (404 & server errors)
✅ MVC folder structure
✅ Secure cookies with expiration

📁 Project Structure
My-travel-journal/
├── controllers/        # Business logic
├── models/             # Mongoose models (User, Listing, Review)
├── routes/             # Express routes
├── views/              # EJS templates
├── public/             # CSS, JS, images
├── utils/
│   └── ExpressError.js # Custom error class
├── middleware.js       # Auth & validation middleware
├── cloudConfig.js      # Cloudinary config (if used)
├── schema.js           # Joi validation schemas
├── app.js              # Main application file
├── package.json
└── README.md

⚙️ Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/Payal76/My-travel-journal.git
cd My-travel-journal

2️⃣ Install Dependencies
npm install

3️⃣ Environment Variables

Create a .env file in the root directory:

NODE_ENV=development
ATLASDB_URL=your_mongodb_atlas_connection_string
SECRET=your_session_secret

4️⃣ Run the Server
node app.js

5️⃣ Open in Browser
http://localhost:8080

🔐 Authentication Flow

Passport Local Strategy is used

User sessions stored in MongoDB Atlas

Secure cookies with httpOnly

Logged-in user available globally as currUser

🔄 Routes Overview
Listings
Method	Route	Description
GET	/listings	Show all listings
GET	/listings/new	New listing form
POST	/listings	Create listing
GET	/listings/:id	Show listing
GET	/listings/:id/edit	Edit listing
PUT	/listings/:id	Update listing
DELETE	/listings/:id	Delete listing
Reviews
Method	Route	Description
POST	/listings/:id/reviews	Add review
DELETE	/listings/:id/reviews/:reviewId	Delete review
Users
Route	Description
/signup	User registration
/login	User login
/logout	User logout
🧪 Error Handling

Custom ExpressError class

404 Page Not Found handling

Centralized error middleware

Error page rendered using EJS

📝 Scripts
node app.js     # Start server

👤 Author

Payal
GitHub: Payal76
