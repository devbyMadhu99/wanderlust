# 🌍 Wanderlust – Discover Your Next Stay

Wanderlust is a full-stack travel accommodation platform where users can explore unique stays, discover destinations, and share their travel experiences through reviews.
## 🌐 Live Demo

[Click here to explore Wanderlust](https://wanderlust-pwn7.onrender.com/listings)

## ✨ Features

- Browse and explore travel listings.
- Search and filter listings by category.
- View detailed listing information.
- User authentication and authorization.
- Create, edit, and delete listings.
- Add and delete reviews with star ratings.
- Image uploads using Cloudinary.
- Interactive maps and location-based listings.
- Flash messages and session management.
- Responsive user interface.

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- EJS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js

**Other Tools & Services**
- Cloudinary
- Mapbox
- MongoDB Atlas
- Render
- Git & GitHub

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/devbyMadhu99/wanderlust.git
```

### 2. Navigate to the project directory

```bash
cd wanderlust
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your credentials:

```env
ATLASDB_URL=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_token
```

Use the exact environment variable names expected by your project.

### 5. Start the application

```bash
nodemon app.js
```

Open in your browser:

```text
http://localhost:8080/listings
```

## 📂 Project Structure

```text
wanderlust/
│
├── controllers/
├── models/
├── routes/
├── views/
├── public/
├── utils/
├── init/
├── cloudConfig.js
├── middleware.js
├── app.js
├── schema.js
├── package.json
└── .gitignore
```

## 🌐 Deployment

The application is deployed on Render and uses MongoDB Atlas for cloud database storage.
## 🌐 Live Demo

[Click here to explore Wanderlust](https://wanderlust-pwn7.onrender.com/listings)

## 👩‍💻 Author

**Madhu Yadav**

- GitHub: [@devbyMadhu99](https://github.com/devbyMadhu99)
- LinkedIn: [Madhu Yadav](https://www.linkedin.com/in/madhu-yadav-73093342a/)

---

⭐ If you like this project, feel free to explore the repository and give it a star!
