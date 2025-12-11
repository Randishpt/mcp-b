# MCP B Modify Service

Microservice backend untuk menangani modifikasi data, khususnya pembuatan pesanan baru dan pengurangan stok melalui komunikasi dengan Service A.

## Fitur

-   **Create Order**: Menerima request pembuatan pesanan baru.
-   **Stock Management**: Berkomunikasi dengan MCP A (Query Service) untuk mengecek dan mengurangi stok barang.
-   **Logging**: Pencatatan log sederhana untuk setiap pesanan yang masuk.

## Persyaratam Sistem

-   [Node.js](https://nodejs.org/) (versi 14 atau lebih baru)
-   NPM (biasanya sudah terinstall dengan Node.js)

## Instalasi

1.  Clone repository ini atau download source code.
2.  Buka terminal dan navigasikan ke direktori project ini.
3.  Install dependencies:
    ```bash
    npm install
    ```

## Konfigurasi

Service ini menggunakan environment variables berikut (opsional, default tersedia):

-   `PORT`: Port untuk server ini (Default: `3002`)
-   MCP A URL diasumsikan berjalan di `http://localhost:3001`

Aplikasi akan berjalan secara default di `http://localhost:3002`.

## Menjalankan Aplikasi

Untuk menjalankan server di mode development:

```bash
npm start
```

Output terminal akan menampilkan:
```
MCP B Modify Server berjalan di port 3002
```

## API Endpoint列表

### 1. Create New Order

Membuat pesanan baru dan memicu pengurangan stok di Service A.

-   **URL**: `/api/v1/new-order`
-   **Method**: `POST`
-   **Headers**: `Content-Type: application/json`
-   **Body Parameter**:

    | Key        | Type   | Description              |
    | ---------- | ------ | ------------------------ |
    | `product`  | String | Nama produk (Wajib)      |
    | `quantity` | Number | Jumlah barang (Opsional, Default: 1) |

-   **Contoh Request**:

    ```json
    {
      "product": "Laptop",
      "quantity": 2
    }
    ```

-   **Contoh Response Sukses (201)**:

    ```json
    {
      "message": "Pesanan Laptop berhasil dicatat.",
      "orderId": 1,
      "status": "Processing",
      "stockUpdated": 48
    }
    ```

-   **Contoh Response Gagal (400)**:

    ```json
    {
      "message": "Gagal update stok: Stock not sufficient"
    }
    ```

## Struktur Project

```
├── modifyServer.js   # Entry point aplikasi
├── package.json      # Dependencies dan scripts
├── .gitignore        # File yang diabaikan git
├── README.md         # Dokumentasi project
└── node_modules/     # Pustaka/library (jangan di-commit)
```

## Catatan Tambahan

-   Pastikan **MCP A (Query Service)** sudah berjalan di port `3001` sebelum melakukan request order, karena service ini bergantung padanya untuk update stok.
