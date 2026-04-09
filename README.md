# 🍔 BiteGo - Luxury Food Delivery Experience

![BiteGo Banner](./assets/food_delivery_banner.png)

## ✨ Elevate Your Dining Experience

**BiteGo** is a premium, full-stack food delivery application designed to bring the world's finest culinary delights directly to your doorstep. Combining a sleek, modern frontend with a robust and scalable backend, BiteGo offers a seamless experience for food enthusiasts and restaurateurs alike.

---

## 🚀 Key Features

- **💎 Elegant UI/UX:** A visually stunning and responsive interface built with React, ensuring a premium browsing experience across all devices.
- **🔐 Secure Authentication:** Industry-standard security using JWT (JSON Web Tokens) for safe and reliable user access.
- **🍽️ Gourmet Menus:** Explore a curated selection of restaurants and their exquisite offerings with ease.
- **📦 Seamless Ordering:** A streamlined flow from menu selection to order placement.
- **⚡ High Performance:** Optimized backend powered by Django REST Framework, delivering rapid response times.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18
- **Routing:** React Router 6
- **API Client:** Axios
- **Styling:** Custom Vanilla CSS (Sleek & Modern)

### Backend
- **Framework:** Django 5.2 (Python)
- **API:** Django REST Framework (DRF)
- **Authentication:** SimpleJWT
- **Database:** SQLite (Lightweight & Efficient)
- **Image Processing:** Pillow (for high-fidelity food imagery)

---

## 🛠️ Installation & Setup

### Prerequisites
- Python 3.10+
- Node.js 16+
- npm or yarn

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```
3. Activate the virtual environment:
   - **Windows:** `venv\Scripts\activate`
   - **Mac/Linux:** `source venv/bin/activate`
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Run migrations:
   ```bash
   python manage.py migrate
   ```
6. Start the development server:
   ```bash
   python manage.py run server
   ```

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

---

## 📸 Preview

*The luxury banner at the top represents the premium quality and aesthetic standards BiteGo aims to deliver.*

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Developed with ❤️ by [Qamer Hassan](https://github.com/QamerHassan)
