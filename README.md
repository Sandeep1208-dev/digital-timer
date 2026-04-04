# Digital Timer App

A clean and responsive Digital Timer app built with React.js that lets you set a custom timer, start, pause, and reset it with ease.

---

## 📸 Features

- Set custom timer limit (in minutes) using + and - buttons
- Start and Pause the timer with a single button
- Reset the timer back to default (25 minutes)
- Displays remaining time in MM:SS format
- Shows timer status — Running or Paused
- Increase/Decrease buttons are disabled while timer is running
- Auto stops when the timer reaches 00:00
- Fully responsive — works on mobile and desktop

---

## 🛠️ Technologies Used

- React.js (Class Component)
- CSS3
---

## 📁 Project Structure

digital-timer/
│
├── src/
│   ├── components/
│   │   └── DigitalTimer/
│   │       ├── index.js       # Main Timer Component
│   │       └── index.css      # Component Styles
│   └── App.js
├── public/
│   └── index.html
├── package.json
└── README.md

---

## ⚙️ How It Works

- Default timer is set to 25 minutes
- Press Start to begin the countdown
- Press Pause to pause it at any point
- Use + or - to adjust the timer limit (only when paused)
- Press Reset to go back to 25:00
- Timer automatically stops when it reaches 00:00

---

## 🚀 How to Run Locally

1. Clone the repository:
   git clone https://github.com/Sandeep1208-dev/digital-timer.git

2. Open the project folder:
   cd digital-timer

3. Install dependencies:
   npm install

4. Start the app:
   npm start

5. Open your browser and go to:
   http://localhost:3000

---

## 📦 Deployment

To build for production:
   npm run build

Then deploy the build folder to GitHub Pages, Netlify, or Vercel.

---

## 👨‍💻 Author

Sandeep
© 2024
