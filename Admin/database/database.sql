CREATE DATABASE IF NOT EXISTS toko_db;
USE toko_db;

-- TABLE PRODUK
CREATE TABLE produk (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100)
);

INSERT INTO produk (nama) VALUES
('Beras'), ('Gula'), ('Minyak'), ('Telur'), ('Sabun'),
('Teh'), ('Kopi'), ('Susu'), ('Mie Instan'), ('Sarden');

-- TABLE STOK
CREATE TABLE stok (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produk_id INT,
    jumlah INT DEFAULT 100,
    FOREIGN KEY (produk_id) REFERENCES produk(id)
);

INSERT INTO stok (produk_id, jumlah)
SELECT id, 100 FROM produk;

-- TABLE PEMBELIAN
CREATE TABLE pembelian (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produk_id INT,
    qty INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
