import sqlite3
from flask import Flask, jsonify

app = Flask(__name__, static_folder="../frontend/dist", static_url_path="")

@app.get("/")
def home():
    return app.send_static_file("index.html")

PRODUCTS = [
    ("Gentle Cleanser", "Sample Brand A", "Cleanser", 299, "Dry,Both", 1, 1, "Glycerin,Coco-Glucoside,Aloe Vera"),
    ("Foam Face Wash", "Sample Brand B", "Cleanser", 249, "Oily", 0, 1, "Coco-Glucoside,Niacinamide,Fragrance"),
    ("Daily Moisturizer", "Sample Brand A", "Moisturizer", 399, "Dry", 1, 1, "Glycerin,Ceramide NP,Sodium Hyaluronate"),
    ("Gel Moisturizer", "Sample Brand C", "Moisturizer", 499, "Oily,Both", 0, 1, "Niacinamide,Sodium Hyaluronate,Fragrance"),
    ("Light Sunscreen", "Sample Brand B", "Sunscreen", 449, "Dry,Both", 1, 0, "Zinc Oxide,Glycerin,Alcohol Denat."),
    ("Matte Sunscreen", "Sample Brand C", "Sunscreen", 549, "Oily", 1, 1, "Zinc Oxide,Niacinamide,Aloe Vera"),
]

def connect():
    db = sqlite3.connect("glowmatch.db")
    db.row_factory = sqlite3.Row
    return db

def setup():
    db = connect()
    db.execute("""CREATE TABLE IF NOT EXISTS catalog (
        name TEXT PRIMARY KEY, brand TEXT, category TEXT, price INTEGER,
        feel TEXT, fragranceFree INTEGER, alcoholFree INTEGER, ingredients TEXT)""")
    db.executemany("INSERT OR REPLACE INTO catalog VALUES (?,?,?,?,?,?,?,?)", PRODUCTS)
    db.commit()
    db.close()

@app.get("/api/products")
def get_products():
    db = connect()
    rows = db.execute("SELECT * FROM catalog").fetchall()
    db.close()
    return jsonify([
        {**dict(r), "feel": r["feel"].split(","),
         "ingredients": r["ingredients"].split(","),
         "fragranceFree": bool(r["fragranceFree"]),
         "alcoholFree": bool(r["alcoholFree"])}
        for r in rows
    ])

setup()

if __name__ == "__main__":
    app.run(port=5000, debug=True)