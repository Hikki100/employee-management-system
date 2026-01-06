# Employee Management API

REST API untuk mengelola data karyawan dengan arsitektur MVC (Model-View-Controller).

## 🚀 Teknologi

- **Node.js** - Runtime JavaScript
- **Express.js** - Web framework
- **CORS** - Cross-Origin Resource Sharing
- **In-memory Database** - Array untuk simulasi database

## 📁 Struktur Folder (MVC)

```
employee-management-api/
├── src/
│   ├── controllers/      # Menangani HTTP request & response
│   │   └── employeeController.js
│   ├── services/         # Business logic & validasi
│   │   └── employeeService.js
│   ├── repositories/     # Data access layer (CRUD operations)
│   │   └── employeeRepository.js
│   └── models/          # Data model & validation rules
│       └── employeeModel.js
├── index.js             # Entry point aplikasi
├── package.json
├── .gitignore
└── README.md
```

## 📋 Entity: Employee

| Field     | Type          | Keterangan             |
| --------- | ------------- | ---------------------- |
| id        | Long          | Auto increment, unique |
| name      | String        | Nama lengkap karyawan  |
| email     | String        | Email (harus unik)     |
| position  | String        | Jabatan karyawan       |
| salary    | Double        | Gaji karyawan (IDR)    |
| createdAt | LocalDateTime | Waktu data dibuat      |

## 🔌 Endpoint REST API

| Method | Endpoint             | Deskripsi                     |
| ------ | -------------------- | ----------------------------- |
| GET    | `/api/employees`     | Menampilkan semua karyawan    |
| GET    | `/api/employees/:id` | Menampilkan detail 1 karyawan |
| POST   | `/api/employees`     | Menambahkan karyawan baru     |
| PUT    | `/api/employees/:id` | Mengubah data karyawan        |
| DELETE | `/api/employees/:id` | Menghapus data karyawan       |

## ✅ Fitur

- ✨ Validasi input (email format, salary > 0)
- 🛡️ Global error handling
- 📧 Email harus unik (tidak boleh duplikat)
- 🔍 Input validation dengan feedback error yang jelas
- ⚡ Response format JSON yang konsisten

## 🛠️ Cara Menjalankan Project

### Prasyarat

- Node.js versi 14 atau lebih baru
- npm (Node Package Manager)

### Langkah-langkah

1. **Install dependencies**

```bash
   npm install
```

2. **Jalankan server development**

```bash
   npm run dev
```

3. **Jalankan server production**

```bash
   npm start
```

4. **Server akan berjalan di:**

```
   http://localhost:3001
```

## 📝 Contoh Penggunaan API

### 1. GET All Employees

```bash
curl http://localhost:3001/api/employees
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "position": "Software Engineer",
      "salary": 8000000,
      "createdAt": "2026-01-06T..."
    }
  ],
  "message": "Employees retrieved successfully"
}
```

### 2. GET Employee by ID

```bash
curl http://localhost:3001/api/employees/1
```

### 3. POST Create Employee

```bash
curl -X POST http://localhost:3001/api/employees \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Budi Santoso",
    "email": "budi@example.com",
    "position": "Frontend Developer",
    "salary": 7000000
  }'
```

### 4. PUT Update Employee

```bash
curl -X PUT http://localhost:3001/api/employees/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe Updated",
    "email": "john.updated@example.com",
    "position": "Senior Engineer",
    "salary": 12000000
  }'
```

### 5. DELETE Employee

```bash
curl -X DELETE http://localhost:3001/api/employees/1
```

## 🧪 Testing API

Anda bisa menggunakan tools berikut untuk testing:

- **Postman**: https://www.postman.com/
- **Thunder Client**: Extension di VS Code
- **cURL**: Command line tool

## ⚙️ Environment Variables

Default configuration:

```
PORT=3001
```

Untuk mengubah port, buat file `.env`:

```env
PORT=3002
```

## 📦 Dependencies

```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

## 🔧 Development Dependencies

```json
{
  "nodemon": "^3.0.1"
}
```

## 🏗️ Arsitektur MVC

- **Model**: Mendefinisikan struktur data dan validation rules
- **Repository**: Mengelola data access (CRUD operations)
- **Service**: Business logic dan validasi kompleks
- **Controller**: Handle HTTP requests dan responses

## 🚫 Validasi Rules

| Field    | Validasi                       |
| -------- | ------------------------------ |
| name     | Required, tidak boleh kosong   |
| email    | Required, format valid, unique |
| position | Required, tidak boleh kosong   |
| salary   | Required, harus angka > 0      |

## 🐛 Error Handling

API menggunakan standard HTTP status codes:

- **200**: Success (GET, PUT, DELETE)
- **201**: Created (POST)
- **400**: Bad Request (validasi gagal)
- **404**: Not Found (resource tidak ditemukan)
- **500**: Internal Server Error

## 👨‍💻 Author

**Rizky Hidayat** - Junior Developer Intern Candidate PT Juke Solusi Teknologi

## 📄 License

ISC
