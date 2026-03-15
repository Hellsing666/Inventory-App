# MANGA NEXUS - Premium Manga Resell Inventory App

A modern, full-stack web application designed for managing a digital manga collection and resale inventory. Built with the **PERN stack** (PostgreSQL, Express, React, Node.js) and styled with Tailwind CSS & DaisyUI for a premium, sleek user experience.

---

## 🚀 Features

- **Store & Manage Inventory**: Seamlessly perform CRUD operations to manage manga listings (Title, Author, Volume, Condition, Price, and Cover Image).
- **Modern User Interface**: A dynamic, responsive UI featuring glassmorphism effects, micro-animations, and curated color palettes.
- **Theme Switching**: Includes a dynamic theme selector with multiple dark and light themes.
- **Robust Backend**: Powered by Node.js, Express, and a Serverless PostgreSQL database (Neon).
- **State Management**: Fluid frontend state management handled by Zustand.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), Tailwind CSS, DaisyUI, Zustand for state management, React Router DOM, Lucide React (Icons).
- **Backend**: Node.js, Express.js.
- **Database**: PostgreSQL (Neon Serverless).
- **Security**: Helmet, Arcjet (Rate limiting & Bot protection).

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18+)
- A Neon PostgreSQL Database URL

### 1. Clone the repository
\`\`\`bash
git clone <your-repo-url>
cd PERN_Stack
\`\`\`

### 2. Configure Environment Variables
Create a \`.env\` file in the root directory:
\`\`\`env
PORT=3000
DATABASE_URL=your_neon_postgres_connection_string
\`\`\`

### 3. Install Dependencies

**Backend:**
\`\`\`bash
cd backend
npm install
\`\`\`

**Frontend:**
\`\`\`bash
cd frontend
npm install
\`\`\`

### 4. Run the Application Localy

To run both the backend and frontend concurrently from the root directory (assuming a root package.json script is setup) or individually:

**Start Backend (runs on port 3000):**
\`\`\`bash
cd backend
npm run dev
\`\`\`

**Start Frontend (runs on port 5173/5175):**
\`\`\`bash
cd frontend
npm run dev
\`\`\`

---

## 🎨 Design & UI Highlights

The application features a unique visual identity, stepping away from generic looks:
- Custom \`Hexagon\` and \`BookOpen\` icons to represent a vault/library motif.
- Empty states featuring detailed animated graphics.
- Price values formatted automatically with the Indian Rupee (₹) symbol.
- Interactive modal designs for adding and managing inventory assets.

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📝 License
This project is open-source and available under the MIT License.
