# 🌟 Lalit Mehra - Portfolio Website

A modern, interactive portfolio website showcasing my work as a Full-Stack Developer. Built with a focus on performance, clean UI, and smooth animations.

---

## 🚀 Live Demo

🔗 https://portfolio-2tkm.vercel.app/

---

## ✨ Features

- ⚡ Interactive Hero Section with animations & particle background  
- 🎯 Clean About Section with stats & skills overview  
- 🛠️ Skills Section with categorized tech stack  
- 💼 Projects Showcase with live demo & GitHub links  
- 📩 Contact Form with email integration  
- 🌗 Dark/Light Mode toggle  
- 🎨 Smooth animations using Framer Motion  
- 📱 Fully responsive design  

---

## 🛠️ Tech Stack

### Frontend
- React.js  
- Tailwind CSS  
- JavaScript  

### Backend
- Node.js  
- Express.js  
- Nodemailer (SMTP email delivery)

### Tools
- Git & GitHub  
- VS Code  

---

## 📂 Project Structure

```
portfolio/
├── public/
│   └── Lalit_Mehra_Resume.pdf
├── src/
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── hooks/
│   ├── lib/
│   └── App.jsx
├── index.html
├── package.json
```

---

## 🚦 Getting Started

### 1️⃣ Clone the repo

```bash
git clone https://github.com/Lalitmehra9720/Portfolio.git
cd your-portfolio
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run project

```bash
npm run dev
```

### 4️⃣ Configure the contact form backend

The contact form sends messages to the Express API, which delivers them through SMTP. Copy `.env.example` to `.env` and set your SMTP credentials and recipient address. With Gmail, use a Google App Password (not your account password); SMTP credentials must only be configured on the backend and must never use a `VITE_` prefix.

Run the API and frontend in separate terminals:

```bash
npm run dev:api
npm run dev
```

The Vite development server proxies `/api` requests to `http://localhost:3001`.

For deployment, run `npm run start:api` on your Node.js backend host and set its SMTP variables plus `CLIENT_ORIGIN` to your deployed frontend origin. Set `VITE_API_URL` to the backend's public origin before building the frontend if the frontend and API are on different hosts. If the API is behind one trusted reverse proxy, set `TRUST_PROXY=1` so rate limiting uses visitor IPs. Keep SMTP credentials only in the backend host's environment configuration.

---

## 💼 Projects

### 🔐 Authentication System
- Full-stack login/signup system  
- Tech: MERN Stack  
- 🔗 Live: https://atg-proj.vercel.app/  
- 💻 Code: https://github.com/Lalitmehra9720/ATG_Proj.git  

---

### 🌦️ SkyCast Weather App
- Real-time weather app using API  
- Tech: React, API  
- 🔗 Live: https://sky-cast-swart-chi.vercel.app/  
- 💻 Code: https://github.com/Lalitmehra9720/SkyCast.git  

---

### 🛒 E-Commerce Clone
- Frontend shopping UI  
- Tech: HTML, CSS, JS, React 
- 🔗 Live: https://e-commerce-clone-j1kv.vercel.app/  
- 💻 Code: https://github.com/Lalitmehra9720/E-Commerce-clone.git  

---

### 📝 Note Harbor
- Notes management app  
- Tech: MERN Stack  
- 💻 Code: https://github.com/Lalitmehra9720/NoteHarbor.git  

---

### 📝 Portfolio website
- personal portfolio website   
- Tech: React, Framer-motion 
- 🔗 Live: https://portfolio-2tkm.vercel.app/
- 💻 Code: https://github.com/Lalitmehra9720/NoteHarbor.git  

---

## 📱 Responsive Design

✔ Desktop  
✔ Tablet  
✔ Mobile  

---

## 🌟 Highlights

- Clean & modern UI  
- Smooth animations  
- Beginner-friendly full-stack projects  
- Recruiter-ready portfolio  

---

## 📧 Contact

👤 **Lalit Mehra**  
📧 Email: lalitmehra1255@gmail.com  
🔗 LinkedIn: https://www.linkedin.com/in/lalit-mehra-8a798228a/  
💻 GitHub: https://github.com/Lalitmehra9720  

---

## 📄 License

This project is open source under the MIT License.

---

## 🙌 Final Note

This portfolio is built to showcase my skills as a Full Stack Developer and continuously improve with new projects and features.

---

**Made with ❤️ by Lalit Mehra**
