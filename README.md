<h1 align="center">🅿️ ParkPal</h1>

<p align="center">
  <b>Find a spot. Book it. Park stress-free.</b><br/>
  A full-stack parking slot booking platform with separate user and admin workflows.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>

---

## ✨ Features

**👤 Users**
- Sign up and sign in
- Browse parking locations and available slots
- Book a slot and view booking history
- Raise queries to the admin

**🛠️ Admins**
- Admin dashboard
- Manage parking locations and slots
- View bookings
- Respond to user queries

## 🏗️ Architecture

```mermaid
flowchart LR
    B[Browser<br/>HTML / CSS / JS] -->|HTTP| E[Express server]
    E --> R[Routes<br/>users / admin / bookings]
    R --> M[Mongoose models]
    M --> D[(MongoDB)]
```

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| Database | MongoDB |
| Structure | Modular `routes`, `models`, `config` |

## ⚙️ Run Locally

```bash
git clone https://github.com/karthikesh15/ParkPal.git
cd ParkPal
npm install
```

Create a `.env` file (never commit it):

```env
MONGO_URI=mongodb://localhost:27017/parkpal
PORT=3000
```

```bash
node server.js
```

Open `http://localhost:3000`.

## 👤 Author

**S D Karthikesh** | [LinkedIn](https://linkedin.com/in/karthikesh-sd) | [GitHub](https://github.com/karthikesh15) | sdkarthikesh2005@gmail.com
