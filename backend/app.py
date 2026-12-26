import sqlite3
from flask import Flask, jsonify

app = Flask(__name__)

PRODUCTS = [
    ("Gentle Cleanser", "Sample Brand A", "Cleanser", 299, "Dry,Both", 1, 1),
    ("Foam Face Wash", "Sample Brand B", "Cleanser", 249, "Oily", 0, 1),
    ("Daily Moisturizer", "Sample Brand A", "Moisturizer", 399, "Dry", 1, 1),
    ("Gel Moisturizer", "Sample Brand C", "Moisturizer", 499, "Oily,Both", 0, 1),
    ("Light Sunscreen", "Sample Brand B", "Sunscreen", 449, "Dry,Both", 1, 0),
    ("Matte Sunscreen", "Sample Brand C", "Sunscreen", 549, "Oily", 1, 1),
]

def connect():
    db = sqlite3.connect("glowmatch.db")
    db.row_factory = sqlite3.Row
    return db

def setup():
    db = connect()
    db.execute("""CREATE TABLE IF NOT EXISTS products (
        name TEXT PRIMARY KEY, brand TEXT, category TEXT, price INTEGER,
        feel TEXT, fragranceFree INTEGER, alcoholFree INTEGER)""")
    db.executemany("INSERT OR IGNORE INTO products VALUES (?,?,?,?,?,?,?)", PRODUCTS)
    db.commit()
    db.close()

@app.get("/api/products")
def get_products():
    db = connect()
    rows = db.execute("SELECT * FROM products").fetchall()
    db.close()
    return jsonify([
        {**dict(r), "feel": r["feel"].split(","),
         "fragranceFree": bool(r["fragranceFree"]),
         "alcoholFree": bool(r["alcoholFree"])}
        for r in rows
    ])

setup()

if __name__ == "__main__":
    app.run(port=5000, debug=True)