# 🤖 NobiBot  

NobiBot is an **AI-powered chatbot** that answers any question users ask in real time.  
It uses **Google Gemini API** for generating intelligent responses, with a **Node.js backend**, **React frontend**, and dual database support (**MongoDB & MySQL**) for flexibility.  

---

## 🚀 Tech Stack  

- **Frontend:** React (Chat UI)  
- **Backend:** Node.js + Express.js  
- **Database:** MongoDB (for chat history, sessions), MySQL (for structured data, analytics)  
- **AI Model:** Google Gemini API  
- **Deployment:** Vercel / Render / Heroku (backend), Netlify / Vercel (frontend), Atlas / Railway for DB  

---

## 📂 Project Structure  

NobiBot/
│── backend/ # Node.js + Express backend
│ ├── routes/ # API routes (chat, auth, etc.)
│ ├── models/ # Mongoose + Sequelize models
│ ├── controllers/ # Request handlers
│ ├── config/ # DB + API configurations
│ ├── server.js # Main server entry point
│
│── frontend/ # React app
│ ├── src/
│ │ ├── components/ # Chat UI components
│ │ ├── pages/ # Main pages
│ │ ├── services/ # API calls to backend
│ │ └── App.js # Main React app
│
│── .env # API keys + secrets
│── package.json # Dependencies
│── README.md # Project documentation

yaml
Copy code

---

## ⚙️ Installation  

### 1. Clone the repo  
```bash
git clone https://github.com/KARTIK001-CODER/NobiBot.git
cd NobiBot
2. Setup Backend
bash
Copy code
cd backend
npm install
Create a .env file inside backend/ and add:

env
Copy code
PORT=5000
MONGO_URI=your_mongo_connection_string
MYSQL_URI=mysql://user:password@localhost:3306/nobibot
GEMINI_API_KEY=your_gemini_api_key
Run the backend:

bash
Copy code
npm start
3. Setup Frontend
bash
Copy code
cd frontend
npm install
npm start
🧠 How It Works
User types a question in the React chat UI.

Frontend sends the query → backend (/api/chat).

Backend calls Gemini API with the user’s question.

Gemini API returns a response → backend saves it in MongoDB (history) and/or MySQL (structured logs).

Frontend displays the chatbot’s answer.

🗄️ Database Usage
MongoDB → Store user chats, session history.

MySQL → Store structured analytics (user activity, stats).

📌 Features
✅ Ask any question → get instant Gemini-powered responses

✅ Stores chat history in MongoDB

✅ Stores analytics data in MySQL

✅ Modern React chat UI

✅ Secure backend with API keys stored in .env

🎯 Future Improvements
🔹 Authentication (JWT / OAuth)

🔹 Multi-user support

🔹 Voice-to-text input

🔹 Rich message formatting (images, markdown)

👨‍💻 Author
Kartik Choudhary ✨

GitHub: KARTIK001-CODER