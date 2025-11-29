# Simple Notes App

Aplikasi ini terdiri dari dua bagian:

- **Backend**: Spring Boot (REST API, in-memory storage)
- **Frontend**: Angular 21 yang konsumsi API backend

---

## 1. Menjalankan Backend (Spring Boot)

### Langkah

Masuk ke folder backend:

```bash
cd simple-notes-backend
```

Build dan jalankan:

```bash
mvn clean install
mvn spring-boot:run
```

Secara default backend akan jalan di:

```text
http://localhost:8000
```

Endpoint utama:

- `GET /api/notes` – ambil semua catatan
- `POST /api/notes` – tambah catatan
- `DELETE /api/notes/{id}` – hapus catatan berdasarkan id

Endpoint tambahakn:

- `GET /api/notes/{id}` – ambil catatan berdasarkan id
- `PUT /api/notes/{id}` – ubah catatan berdasarkan id

2. Menjalankan Frontend (Angular)

Langkah
Masuk ke folder frontend:

```bash
cd simple-notes-frontend
```

Install dependencies:

```bash
npm install
```

Jalankan aplikasi:

```bash
npm start
# atau
ng serve
```

Secara default frontend akan jalan di:

```text
http://localhost:4200
```

Pastikan backend sudah jalan di http://localhost:8000
karena frontend akan memanggil API tersebut.
