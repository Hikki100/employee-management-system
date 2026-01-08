# Employee Management Frontend

Aplikasi web untuk mengelola data karyawan dengan fitur CRUD (Create, Read, Update, Delete) lengkap.

## 🚀 Teknologi

- **React.js 18** - JavaScript library untuk UI
- **Axios** - HTTP client untuk API requests
- **CSS3** - Modern responsive styling

## ✨ Fitur Aplikasi

- ✅ **Create** - Tambah karyawan baru dengan form validasi
- 📖 **Read** - Tampilkan daftar semua karyawan dalam tabel
- ✏️ **Update** - Edit data karyawan yang sudah ada
- 🗑️ **Delete** - Hapus karyawan dengan konfirmasi
- 🛡️ **Validasi Real-time** - Validasi input saat mengetik
- 💬 **Notifikasi Interaktif** - Success/error messages
- 📱 **Responsive Design** - Mobile-friendly interface
- 🎨 **Modern UI/UX** - Design yang menarik dan profesional

## 🛠️ Cara Menjalankan Project

### Prasyarat

- Node.js versi 14 atau lebih baru
- Backend API harus sudah running di `http://localhost:3001`

### Langkah-langkah

1. **Install dependencies**

```bash
   npm install
```

2. **Pastikan Backend API sudah running**

   Backend harus berjalan di `http://localhost:3001`

3. **Jalankan aplikasi**

```bash
   npm start
```

4. **Buka di browser**

```
   http://localhost:3000
```

Aplikasi akan otomatis reload jika Anda melakukan perubahan kode.

## 📸 Fitur Detail

### 1. Form Tambah/Edit Karyawan

**Input Fields:**

- **Name** - Nama lengkap karyawan (required)
- **Email** - Email address dengan format validasi (required, unique)
- **Position** - Jabatan/posisi karyawan (required)
- **Salary** - Gaji dalam Rupiah (required, > 0)

**Tombol:**

- **Add Employee** - Simpan data karyawan baru
- **Update Employee** - Update data saat mode edit
- **Cancel** - Batal edit dan reset form

### 2. Tabel Data Karyawan

**Kolom:**

- ID - Identitas unique karyawan
- Name - Nama lengkap
- Email - Email address
- Position - Jabatan
- Salary (IDR) - Gaji dalam format Rupiah
- Created At - Tanggal data dibuat
- Actions - Tombol Edit & Delete

**Aksi:**

- **Edit** - Mengisi form dengan data karyawan untuk diedit
- **Delete** - Menghapus data dengan konfirmasi

## 🎯 Validasi Form

Aplikasi memiliki validasi real-time untuk setiap field:

| Field    | Validasi                              |
| -------- | ------------------------------------- |
| Name     | Tidak boleh kosong                    |
| Email    | Format email valid (contoh@email.com) |
| Position | Tidak boleh kosong                    |
| Salary   | Harus angka dan lebih besar dari 0    |

Jika ada error, pesan error berwarna merah akan muncul di bawah input field.

## 📁 Struktur Project

```
employee-management-frontend/
├── public/
│   ├── index.html        # HTML template
│   └── favicon.ico
├── src/
│   ├── App.js            # Component utama dengan logic CRUD
│   ├── App.css           # Styling aplikasi
│   ├── index.js          # Entry point React
│   └── index.css
├── package.json
└── README.md
```

## 🔧 Konfigurasi

### API URL

Backend API URL dikonfigurasi di `src/App.js`:

```javascript
const API_URL = "http://localhost:3001/api/employees";
```

Jika backend berjalan di URL berbeda, ubah nilai `API_URL`.

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "axios": "^1.6.0"
}
```

## 🎨 Styling

Aplikasi menggunakan **CSS3 modern** dengan fitur:

- Gradient background
- Card-based layout
- Hover effects & transitions
- Responsive breakpoints
- Custom color palette

### Color Scheme

- **Primary**: Purple gradient (#667eea → #764ba2)
- **Success**: Green (#d4edda)
- **Error**: Red (#f8d7da)
- **Edit**: Yellow (#ffc107)
- **Delete**: Red (#dc3545)

## 🌐 Deploy ke Vercel

### Install Vercel CLI

```bash
npm install -g vercel
```

### Login ke Vercel

```bash
vercel login
```

### Deploy

```bash
vercel
```

### Deploy Production

```bash
vercel --prod
```

**PENTING:** Setelah deploy, Anda perlu:

1. Deploy backend ke platform seperti Railway/Render/Heroku
2. Update `API_URL` di `App.js` dengan URL backend production
3. Deploy ulang frontend

## 🚀 Build untuk Production

```bash
npm run build
```

File production-ready akan ada di folder `build/`

## 🐛 Troubleshooting

### CORS Error

Jika muncul error CORS, pastikan backend menggunakan middleware CORS:

```javascript
app.use(cors());
```

### API Not Found (404)

- Pastikan backend running di `http://localhost:3001`
- Cek endpoint `/api/employees` dapat diakses
- Verifikasi `API_URL` di `App.js` sudah benar

### Data Tidak Muncul

- Buka Developer Tools (F12) > Console tab
- Lihat error message
- Pastikan backend mengembalikan data dengan format:

```json
  {
    "success": true,
    "data": [...],
    "message": "..."
  }
```

## 💡 Cara Menggunakan Aplikasi

### Menambah Karyawan Baru

1. Isi semua field di form "Add New Employee"
2. Klik tombol "Add Employee"
3. Data akan muncul di tabel

### Edit Karyawan

1. Klik tombol "Edit" pada row yang ingin diedit
2. Form akan terisi otomatis dengan data karyawan
3. Ubah data yang diinginkan
4. Klik "Update Employee"

### Hapus Karyawan

1. Klik tombol "Delete" pada row yang ingin dihapus
2. Konfirmasi penghapusan
3. Data akan hilang dari tabel

## 🧪 Testing

### Manual Testing Checklist

- [ ] Tambah karyawan baru → Data muncul di tabel
- [ ] Edit karyawan → Data ter-update
- [ ] Hapus karyawan → Data hilang dari tabel
- [ ] Submit form kosong → Muncul validasi error
- [ ] Email format salah → Muncul error "Email format is invalid"
- [ ] Salary 0 atau negatif → Muncul error "Salary must be greater than 0"
- [ ] Email duplikat → Muncul error "Email already exists"

## 📱 Responsive Design

Aplikasi responsive untuk berbagai ukuran layar:

- **Desktop**: Full layout dengan tabel lebar
- **Tablet**: Adjusted spacing
- **Mobile**: Stack layout, scrollable table

## 👨‍💻 Author

**Rizky Hidayat** - Junior Developer Intern Candidate PT Juke Solusi Teknologi

## 🙏 Acknowledgments

- Create React App untuk boilerplate
- Axios untuk HTTP client
- Inspiration dari modern dashboard designs

## 📄 License

ISC
