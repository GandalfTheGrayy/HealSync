# HealSync — Fullstack Doctor-Patient Scheduling Mobile Platform

[![React Native](https://img.shields.io/badge/React%20Native-v0.76+-blue.svg)](https://reactnative.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express-v4.x-lightgrey.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A modern, full-stack **Doctor-Patient Scheduling and Medical Consultation** mobile platform. The ecosystem comprises a fast, native **React Native (TypeScript)** mobile client, connected to a robust **Node.js & Express.js REST API** backend utilizing a **MongoDB** database for secure user and doctor profile registers.

**React Native (TypeScript)** mobil istemcisi, **Node.js & Express.js REST API** backend'i ve **MongoDB** veritabanı ile geliştirilmiş, modern ve tam katmanlı (full-stack) bir **Hekim-Hasta Randevu ve Sağlık Takip** platformudur. Hekim-hasta randevu eşleşmelerini, çalışma takvimlerini ve kullanıcı profillerini ilişkisel olmayan bir veritabanı üzerinde güvenle yönetir.

---

## 📋 Table of Contents / İçindekiler
- [Features / Özellikler](#-features--ozellikler)
- [Tech Stack / Teknolojiler](#%EF%B8%8F-tech-stack--teknolojiler)
- [Directory Structure / Klasör Yapısı](#-directory-structure--klasor-yapisi)
- [Database Schema Models / Veritabanı Modelleri](#-database-schema-models--veritabani-modelleri)
- [Getting Started / Kurulum ve Çalıştırma](#-getting-started--kurulum-ve-calistirma)

---

## 🌟 Features / Özellikler

### 🇬🇧 English
* **Doctor Directory Search:** Browse doctor profiles, specialties, contact info, and availability details.
* **Interactive Booking:** Simple booking flows mapping appointments to available calendar slots.
* **Dual-Portal Roles:** Separation between Patient profiles (consultation history) and Doctor logs (appointment roster).
* **Express.js API Backend:** Scalable API routes parsing user authentications, registrations, and doctor calendar schedules.
* **Mongoose Database Mapping:** Preconfigured doctor and patient collection schemas with data validation rules.
* **Automated Run Scripts:** Bundled `.bat` automation commands to launch Metro bundler and start local Express services instantly.

### 🇹🇷 Türkçe
* **Hekim Arama ve Dizin:** Hekim profillerini, uzmanlık alanlarını ve müsaitlik takvimlerini arama ve filtreleme.
* **Etkileşimli Randevu Alma:** Hekim çalışma saatleri ile eşleşen pratik randevu oluşturma akışları.
* **Çift Yönlü Rol Yönetimi:** Hasta profilleri (randevu geçmişi, kişisel ölçümler) ve Hekim profilleri (hasta ajandası, çalışma saatleri) için ayrı görünümler.
* **Express.js REST API:** Kayıt olma, giriş yapma ve randevu taleplerini işleyen ölçeklenebilir backend yönlendiricileri.
* **Mongoose Şema Yapısı:** MongoDB üzerinde veri doğrulama kuralları içeren Doctor ve User koleksiyon modelleri.
* **Tek Tıkla Otomasyon:** Metro bundler ve Express.js yerel API sunucusunu anında başlatmak için hazırlanmış `.bat` dosyaları.

---

## 🛠️ Tech Stack / Teknolojiler

### Frontend (Mobile Client)
* **Framework:** React Native CLI (TypeScript)
* **Navigation:** React Navigation
* **HTTP Client:** Axios
* **Tooling:** Metro Bundler

### Backend (REST API)
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database / ORM:** MongoDB & Mongoose
* **Environment Configuration:** Dotenv

---

## 🏗️ Directory Structure / Klasör Yapısı

```
Health-app/
├── README.md                   # Fullstack project documentation
├── Proje Raporu (1).docx       # Detailed technical & academic project report
├── .gitignore                  # Combined root ignores (node_modules, builds, pods)
│
├── health/                     # React Native Mobile Client
│   ├── App.tsx                 # Mobile entrypoint
│   ├── Pages/                  # Screen modules (Login, DoctorList, AppointmentBooking, Profile)
│   ├── package.json
│   ├── android/ / ios/         # Native configuration directories
│   ├── start-metro.bat         # Automation: Instantly spin up Metro bundler
│   └── start-app.bat           # Automation: Boot Android emulator environment
│
└── healthRESTAPI/              # Node.js/Express.js Backend API
    ├── index.js                # Server entrypoint (listening on port 3000)
    ├── package.json
    ├── Database/
    │   ├── MongoConnect.js     # MongoDB connection registry
    │   └── Models/             # Mongoose schemas (UserModel.js, DoctorModel.js)
    └── data/                   # Initial seeds and mockup data
```

---

## 🗄️ Database Schema Models / Veritabanı Modelleri
The MongoDB instance manages **2 primary data models** via Mongoose:
* `UserModel`: Handles patient credentials, contact logs, appointments registry history.
* `DoctorModel`: Keeps physician credentials, specialties, availability hours, and phone directories.

---

## 🚀 Getting Started / Kurulum ve Çalıştırma

### Prerequisites / Gereksinimler
* Node.js (v18 or higher recommended)
* MongoDB database server (Local or MongoDB Atlas cloud connection)
* Android Studio / Xcode (for mobile emulators)

### Step 1: Start Backend API / Backend Sunucusunu Çalıştırma
1. Navigate to the backend directory:
   ```bash
   cd healthRESTAPI
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Configure MongoDB connection in `Database/MongoConnect.js` if using custom URLs.
4. Run server:
   ```bash
   node index.js
   # Server will start on http://localhost:3000
   ```

### Step 2: Start Mobile Client / Mobil Uygulamayı Çalıştırma
1. Navigate to the mobile client directory:
   ```bash
   cd ../health
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Open an emulator and launch Metro Bundler:
   ```bash
   start-metro.bat
   ```
4. Build and run on Android/iOS:
   ```bash
   start-app.bat
   ```

---
Developed by **[GandalfTheGrayy](https://github.com/GandalfTheGrayy)**. Licensed under MIT.
