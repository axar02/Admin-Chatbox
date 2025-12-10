const express = require("express");
const app = express();
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const expressLayouts = require("express-ejs-layouts");

// CONFIG EJS
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "layout");

// STATIC FILE
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: false }));

// KONEKSI MYSQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "toko_db"
});

db.connect((err) => {
    if (err) throw err;
    console.log("Database connected!");
});

// ==========================
// ROUTE HALAMAN DEPAN
// ==========================
app.get("/", (req, res) => {
    res.render("index");
});

// ==========================
// INPUT PEMBELIAN
// ==========================
app.get("/pembelian", (req, res) => {
    db.query("SELECT * FROM produk", (err, produk) => {
        res.render("pembelian", { produk });
    });
});

app.post("/pembelian", (req, res) => {
    const { produk_id, qty } = req.body;

    db.query(
        "INSERT INTO pembelian (produk_id, qty) VALUES (?, ?)",
        [produk_id, qty],
        (err, result) => {
            if (err) throw err;

            // Setelah berhasil → tetap di halaman input pembelian
            db.query("SELECT * FROM produk", (err, produk) => {
                res.render("pembelian", {
                    produk,
                    success: "Pembelian berhasil disimpan!"
                });
            });
        }
    );
});


// ==========================
// LIST PEMBELIAN
// ==========================
app.get("/pembelian/list", (req, res) => {
    const sql = `
        SELECT pembelian.id, produk.nama, pembelian.qty, pembelian.created_at
        FROM pembelian
        JOIN produk ON produk.id = pembelian.produk_id
        ORDER BY pembelian.id DESC
    `;

    db.query(sql, (err, data) => {
        res.render("listPembelian", { data });
    });
});

// ==========================
// CANCEL PEMBELIAN
// ==========================
app.get("/pembelian/cancel/:id", (req, res) => {
    const id = req.params.id;

    db.query("SELECT * FROM pembelian WHERE id = ?", [id], (err, rows) => {
        if (rows.length === 0) return res.redirect("/pembelian/list");

        const pembelian = rows[0];

        // Kembalikan stok
        db.query(
            "UPDATE stok SET jumlah = jumlah + ? WHERE produk_id = ?",
            [pembelian.qty, pembelian.produk_id]
        );

        // Hapus transaksi
        db.query("DELETE FROM pembelian WHERE id = ?", [id], () => {
            res.redirect("/pembelian/list");
        });
    });
});


// START SERVER
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
