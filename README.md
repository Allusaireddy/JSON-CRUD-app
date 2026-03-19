# Student Management App

This is a simple frontend project that interacts with a JSON server to perform basic CRUD operations on student data.

## 📌 Features

* Fetch student data
* Update student details (commented code)
* Delete student by ID (active feature)
* Simple HTML form interface

## 🛠️ Technologies Used

* HTML
* CSS
* JavaScript
* JSON Server

## 📂 Project Structure

```
.
├── db.json
├── index.html
├── index.js
└── styles.css
```

## ⚙️ Setup Instructions

### 1. Install JSON Server

```bash
npm install -g json-server
```

### 2. Start Server

```bash
json-server --watch db.json
```

Server runs at:

```
http://localhost:3000
```

### 3. Open Project

Open `index.html` in your browser.

## 🔗 API Endpoints

* GET `/students`
* PUT `/students/:id`
* DELETE `/students/:id`

## 📌 Example Data

Students and courses are stored in `db.json`.

## 🚀 Future Improvements

* Add UI for displaying students
* Add validation
* Add POST (create student)
* Improve styling

## 👨‍💻 Author

Allu Nagasai Yashwanth Reddy
