"""
EduVerse — Python Flask Backend Server with SQLite Database
Integrated Adaptive Post-Test Engine (DDA), Telemetry Analytics & Static Asset Server
"""

import os
import json
import sqlite3
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
DB_PATH = os.path.join(BASE_DIR, "eduverse.db")

app = Flask(__name__, static_folder=BASE_DIR, static_url_path="")
CORS(app)


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # 1. Questions Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            chapter TEXT NOT NULL,
            tier INTEGER NOT NULL,
            category TEXT NOT NULL, -- 'numerical' or 'analytical'
            question_text TEXT NOT NULL,
            options TEXT NOT NULL,   -- JSON array of 4 options
            correct_index INTEGER NOT NULL,
            explanation TEXT NOT NULL
        )
    """)

    # 2. Student Profiles
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS student_profiles (
            name TEXT PRIMARY KEY,
            current_tier INTEGER DEFAULT 1,
            score INTEGER DEFAULT 0,
            streak INTEGER DEFAULT 0,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # 3. Quiz Attempts (Telemetry log)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS quiz_attempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_name TEXT NOT NULL,
            question_id INTEGER NOT NULL,
            category TEXT NOT NULL,
            tier INTEGER NOT NULL,
            selected_index INTEGER NOT NULL,
            is_correct INTEGER NOT NULL,
            time_taken REAL NOT NULL,
            score_earned INTEGER DEFAULT 0,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (question_id) REFERENCES questions(id)
        )
    """)

    # 4. Users Table (Authentication & Student Credentials)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL COLLATE NOCASE,
            password TEXT NOT NULL,
            class_grade INTEGER DEFAULT 6,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Seed default registered students if users table is empty
    cursor.execute("SELECT COUNT(*) AS count FROM users")
    if cursor.fetchone()["count"] == 0:
        cursor.execute("""
            INSERT INTO users (name, email, password, class_grade)
            VALUES (?, ?, ?, ?), (?, ?, ?, ?)
        """, (
            'Aarav Sharma', 'aarav@eduverse.org', generate_password_hash('aarav123'), 6,
            'apar saran', 'apar@eduverse.org', generate_password_hash('apar123'), 6
        ))
        cursor.execute("INSERT OR IGNORE INTO student_profiles (name, current_tier, score, streak) VALUES ('Aarav Sharma', 1, 0, 0)")
        cursor.execute("INSERT OR IGNORE INTO student_profiles (name, current_tier, score, streak) VALUES ('apar saran', 1, 0, 0)")
        cursor.execute("INSERT OR IGNORE INTO student_profiles (name, current_tier, score, streak) VALUES ('Aarav', 1, 30, 0)")

    # Migrate any legacy plaintext user passwords to hashed passwords
    cursor.execute("SELECT id, password FROM users")
    for row in cursor.fetchall():
        pw = row["password"] or ""
        if not (pw.startswith("scrypt:") or pw.startswith("pbkdf2:")):
            cursor.execute("UPDATE users SET password = ? WHERE id = ?", (generate_password_hash(pw), row["id"]))

    # Populate question bank if empty or outdated
    cursor.execute("SELECT COUNT(*) AS count FROM questions")
    if cursor.fetchone()["count"] < 45:
        cursor.execute("DELETE FROM questions")
        seed_questions(cursor)
    else:
        # Ensure Q48 answer key fix (2*(12+6)=36 cm -> index 1) applies to existing DBs
        cursor.execute(
            "UPDATE questions SET correct_index = 1 WHERE question_text LIKE '%Two identical square tiles of side 6 cm%' AND correct_index = 2"
        )

    conn.commit()
    conn.close()


def seed_questions(cursor):
    sample_questions = [
        # =========================================================================
        # --- TIER 1: FOUNDATION (15 QUESTIONS) ---
        # =========================================================================
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "What is the area of a rectangle with length 6 cm and breadth 3 cm?",
            json.dumps(["12 cm²", "18 cm²", "24 cm²", "36 cm²"]),
            1,
            "Area of Rectangle = Length × Breadth = 6 cm × 3 cm = 18 cm² (18 unit square tiles enclosed)."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "analytical",
            "If a square has a total perimeter of 20 cm, how is its side length determined?",
            json.dumps([
                "Multiply 20 by 4 = 80 cm",
                "Divide 20 by 4 = 5 cm",
                "Divide 20 by 2 = 10 cm",
                "Square 20 to get 400 cm"
            ]),
            1,
            "A square has 4 equal sides. Perimeter = 4 × Side. Therefore, Side = Perimeter ÷ 4 = 20 ÷ 4 = 5 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "A square photo frame has each side equal to 7 cm. What is the total length of the wooden border enclosing it?",
            json.dumps(["14 cm", "21 cm", "28 cm", "49 cm"]),
            2,
            "Perimeter of Square = 4 × Side = 4 × 7 cm = 28 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "analytical",
            "Why is the area of a playground measured in square units (m² or cm²) whereas its perimeter is measured in linear units (m or cm)?",
            json.dumps([
                "Area is always numerically larger than perimeter",
                "Perimeter is a 1D boundary path, while Area measures 2D tile surface coverage",
                "Perimeter requires a compass, while area requires a scale",
                "Because squares have 4 right angles"
            ]),
            1,
            "Perimeter is a one-dimensional distance walked along the outer edge. Area measures two-dimensional flat space covered by 1×1 unit tiles."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "A triangular park has three boundary sides measuring 6 m, 8 m, and 10 m. What is the perimeter of this park?",
            json.dumps(["24 m", "48 m", "30 m", "12 m"]),
            0,
            "Perimeter of triangle = Sum of all 3 sides = 6 m + 8 m + 10 m = 24 m."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "What is the perimeter of a regular pentagon having each side of length 4 cm?",
            json.dumps(["16 cm", "20 cm", "24 cm", "25 cm"]),
            1,
            "A regular pentagon has 5 equal sides. Perimeter = 5 × Side = 5 × 4 cm = 20 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "analytical",
            "Which geometric formula correctly calculates the perimeter of a rectangle with length 'l' and breadth 'b'?",
            json.dumps([
                "l × b",
                "2 × (l + b)",
                "4 × (l + b)",
                "l² + b²"
            ]),
            1,
            "Perimeter is the sum of all 4 sides: l + b + l + b = 2l + 2b = 2 × (l + b)."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "A postage stamp measures 3 cm in length and 2 cm in breadth. How many 1 cm² unit grid squares does it cover?",
            json.dumps(["5 squares", "6 squares", "10 squares", "12 squares"]),
            1,
            "Number of unit squares = Area = Length × Breadth = 3 × 2 = 6 squares (6 cm²)."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "An equilateral triangle has a perimeter of 18 cm. What is the length of each of its three equal sides?",
            json.dumps(["3 cm", "6 cm", "9 cm", "12 cm"]),
            1,
            "An equilateral triangle has 3 equal sides. Side = Perimeter ÷ 3 = 18 ÷ 3 = 6 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "What is the surface area of a square tile with side length 9 cm?",
            json.dumps(["18 cm²", "36 cm²", "81 cm²", "72 cm²"]),
            2,
            "Area of Square = Side × Side = 9 cm × 9 cm = 81 cm²."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "If a person walks completely around the boundary of a rectangular field of 25 m by 15 m once, what total distance did they walk?",
            json.dumps(["40 m", "80 m", "375 m", "100 m"]),
            1,
            "Distance walked = Perimeter = 2 × (Length + Breadth) = 2 × (25 + 15) = 2 × 40 = 80 m."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "A table top has length 2 m and breadth 1.5 m. What is its perimeter?",
            json.dumps(["3.5 m", "5 m", "7 m", "3 m"]),
            2,
            "Perimeter = 2 × (2 m + 1.5 m) = 2 × 3.5 m = 7 m."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "analytical",
            "If 16 unit squares (each 1 cm²) are arranged to form a large square, what is the side length of this square?",
            json.dumps(["2 cm", "4 cm", "8 cm", "16 cm"]),
            1,
            "Area of large square = 16 cm². Side × Side = 16 => Side = 4 cm (a 4×4 grid of tiles)."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "numerical",
            "What is the perimeter of a regular hexagon having each side equal to 6 cm?",
            json.dumps(["24 cm", "30 cm", "36 cm", "42 cm"]),
            2,
            "A regular hexagon has 6 equal sides. Perimeter = 6 × Side = 6 × 6 cm = 36 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            1,
            "analytical",
            "Can the perimeter of a geometric figure be determined if it is NOT a closed shape?",
            json.dumps([
                "Yes, just add any two sides",
                "No, perimeter is defined ONLY for closed figures enclosing an interior",
                "Yes, by doubling the longest line",
                "Perimeter exists for open lines as well"
            ]),
            1,
            "Perimeter is defined strictly as the continuous closed path around an enclosed 2D region. An open curve has length, but no enclosed perimeter."
        ),

        # =========================================================================
        # --- TIER 2: INTERMEDIATE (15 QUESTIONS) ---
        # =========================================================================
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A wire of length 36 cm is bent to form a rectangle of breadth 6 cm. What is the length of this rectangle?",
            json.dumps(["12 cm", "15 cm", "18 cm", "24 cm"]),
            0,
            "Perimeter = 2 × (Length + Breadth) => 36 = 2 × (L + 6) => L + 6 = 18 => Length = 18 - 6 = 12 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "analytical",
            "A square and a rectangle both have the exact same perimeter of 20 cm. The rectangle has dimensions 7 cm × 3 cm. Which shape encloses MORE area?",
            json.dumps([
                "Square (25 cm² vs 21 cm²)",
                "Rectangle (21 cm² vs 20 cm²)",
                "Both enclose identical areas",
                "Cannot be determined without height"
            ]),
            0,
            "Square side = 20 / 4 = 5 cm => Area = 5 × 5 = 25 cm². Rectangle Area = 7 × 3 = 21 cm². For any fixed perimeter, a square ALWAYS encloses more area than a rectangle!"
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A rectangular room is 12 m long and 8 m wide. How many 1 m² square carpet tiles are needed to cover the entire floor?",
            json.dumps(["20 tiles", "40 tiles", "96 tiles", "192 tiles"]),
            2,
            "Area = Length × Breadth = 12 m × 8 m = 96 m². Each tile covers 1 m², so exactly 96 tiles are required."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "analytical",
            "A triangle has base 8 cm and perpendicular height 5 cm. Why do we multiply by ½ in the formula: Area = ½ × Base × Height?",
            json.dumps([
                "Because a triangle has only 3 sides",
                "Because any triangle covers exactly HALF (½) the area of its enclosing bounding rectangle",
                "Because height is perpendicular to the base",
                "Because perimeter was halved"
            ]),
            1,
            "Two identical copies of any triangle can be joined to create a rectangle or parallelogram of Base × Height. Hence, one triangle is exactly ½ of that bounding box."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A square garden of side 15 m is to be fenced with wire. If fencing wire costs ₹20 per meter, what is the total cost of fencing?",
            json.dumps(["₹300", "₹600", "₹1,200", "₹4,500"]),
            2,
            "Perimeter of square = 4 × 15 m = 60 m. Total Cost = 60 m × ₹20/m = ₹1,200."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "The area of a rectangle is 96 cm² and its breadth is 8 cm. What is the PERIMETER of this rectangle?",
            json.dumps(["20 cm", "28 cm", "40 cm", "48 cm"]),
            2,
            "Length = Area / Breadth = 96 / 8 = 12 cm. Perimeter = 2 × (Length + Breadth) = 2 × (12 + 8) = 2 × 20 = 40 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A piece of string 48 cm long is formed into an equilateral triangle. What is the length of each side?",
            json.dumps(["12 cm", "16 cm", "24 cm", "8 cm"]),
            1,
            "Side = Perimeter ÷ 3 = 48 ÷ 3 = 16 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A floor measuring 5 m by 4 m is to be paved with square tiles of side 50 cm (0.5 m). How many tiles are needed?",
            json.dumps(["40 tiles", "80 tiles", "100 tiles", "200 tiles"]),
            1,
            "Floor Area = 5 × 4 = 20 m². Tile Area = 0.5 × 0.5 = 0.25 m². Number of tiles = 20 / 0.25 = 80 tiles."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A square field has an area of 144 m². What is the perimeter of this field?",
            json.dumps(["24 m", "36 m", "48 m", "72 m"]),
            2,
            "Side = √144 = 12 m. Perimeter = 4 × Side = 4 × 12 = 48 m."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A rectangular sheet of paper has length 22 cm and breadth 14 cm. If a strip of 2 cm width is cut off all around its border, what is the area of the remaining inner rectangle?",
            json.dumps(["150 cm²", "180 cm²", "200 cm²", "240 cm²"]),
            1,
            "Inner Length = 22 - 2(2) = 18 cm. Inner Breadth = 14 - 2(2) = 10 cm. Inner Area = 18 × 10 = 180 cm²."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "If the perimeter of a rectangle is 50 cm and its length is 15 cm, what is its AREA?",
            json.dumps(["100 cm²", "150 cm²", "225 cm²", "300 cm²"]),
            1,
            "2 × (15 + Breadth) = 50 => 15 + Breadth = 25 => Breadth = 10 cm. Area = 15 × 10 = 150 cm²."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A runner takes 5 rounds around a rectangular track of length 40 m and breadth 20 m. What is the total distance covered?",
            json.dumps(["300 m", "600 m", "1,200 m", "2,400 m"]),
            1,
            "One round = Perimeter = 2 × (40 + 20) = 120 m. Total distance = 5 × 120 m = 600 m."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "analytical",
            "On a square grid of 1 cm² squares, an irregular leaf shape covers 6 full squares and 8 half squares. What is its estimated area?",
            json.dumps(["8 cm²", "10 cm²", "12 cm²", "14 cm²"]),
            1,
            "Estimated Area = Full squares + (Half squares ÷ 2) = 6 + (8 ÷ 2) = 6 + 4 = 10 cm²."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "numerical",
            "A rectangular hall is 18 m long and 10 m wide. The cost of polishing its wooden floor at ₹15 per square meter is:",
            json.dumps(["₹840", "₹1,800", "₹2,700", "₹3,600"]),
            2,
            "Floor Area = 18 m × 10 m = 180 m². Total Cost = 180 m² × ₹15/m² = ₹2,700."
        ),
        (
            "Chapter 6: Perimeter and Area",
            2,
            "analytical",
            "Why is finding the cost of fencing based on PERIMETER while the cost of carpeting is based on AREA?",
            json.dumps([
                "Fencing wire is cheaper than carpet",
                "Fencing covers outer boundary (1D) whereas carpeting covers inner floor surface (2D)",
                "Fences are made of metal, carpets of fabric",
                "Because perimeter uses multiplication while area uses addition"
            ]),
            1,
            "Fencing wire runs along the 1D outer boundary line (Perimeter), while carpet covers the 2D planar floor surface (Area)."
        ),

        # =========================================================================
        # --- TIER 3: ADVANCED / ANALYTICAL (15 QUESTIONS) ---
        # =========================================================================
        (
            "Chapter 6: Perimeter and Area",
            3,
            "analytical",
            "If the length of a rectangle is doubled (2×) and its breadth is halved (½×), what happens to its total area?",
            json.dumps([
                "Area is doubled",
                "Area remains completely unchanged: (2L) × (B/2) = L × B",
                "Area is halved",
                "Area increases by 4 times"
            ]),
            1,
            "New Area = (2 × L) × (B / 2) = (2 / 2) × (L × B) = L × B. The factors of 2 cancel out, so the area stays exactly the same!"
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "analytical",
            "A surveyor needs to fence a triangular plot. Which of the following sets of fence side lengths is GEOMETRICALLY IMPOSSIBLE to close into a triangle?",
            json.dumps([
                "5 m, 6 m, 7 m",
                "3 m, 4 m, 8 m",
                "6 m, 8 m, 10 m",
                "7 m, 7 m, 7 m"
            ]),
            1,
            "By the Triangle Inequality Theorem, the sum of any two sides must strictly exceed the third. Here, 3 + 4 = 7, which is LESS than 8! These two sides can never meet to close the triangle."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "numerical",
            "Two identical square tiles of side 6 cm are glued together edge-to-edge to form a single rectangle. What is the PERIMETER of this new rectangle?",
            json.dumps(["48 cm", "36 cm", "30 cm", "24 cm"]),
            1,
            "The new rectangle has Length = 6 + 6 = 12 cm and Breadth = 6 cm. Perimeter = 2 × (12 + 6) = 2 × 18 = 36 cm. (Notice two inner 6 cm edges are hidden inside)."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "analytical",
            "If you double every side of a square (side becomes 2s), its perimeter doubles (2×). By what factor does its AREA increase?",
            json.dumps([
                "2 times",
                "4 times: (2s)² = 4s²",
                "8 times",
                "Area does not change"
            ]),
            1,
            "Original Area = s². New Area = (2s) × (2s) = 4s². Doubling the side multiplies the 2D surface area by 4 (the square of the scale factor)!"
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "numerical",
            "A rectangular vegetable garden has an area of 72 m² and a length of 12 m. What is the PERIMETER of this garden?",
            json.dumps(["18 m", "30 m", "36 m", "48 m"]),
            2,
            "Breadth = Area / Length = 72 / 12 = 6 m. Perimeter = 2 × (Length + Breadth) = 2 × (12 + 6) = 2 × 18 = 36 m."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "numerical",
            "A square garden of side 20 m has a walking path of uniform width 2 m built along the INSIDE of its boundary. What is the area of this walking path?",
            json.dumps(["76 m²", "144 m²", "160 m²", "256 m²"]),
            1,
            "Outer Area = 20 × 20 = 400 m². Inner unpaved square side = 20 - 2(2) = 16 m. Inner Area = 16 × 16 = 256 m². Path Area = 400 - 256 = 144 m²."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "analytical",
            "Two rectangles have the exact same area of 36 cm². Rectangle A is 6 cm × 6 cm (a square), and Rectangle B is 12 cm × 3 cm. Which one requires MORE border ribbon (perimeter)?",
            json.dumps([
                "Rectangle A (Square)",
                "Rectangle B (Long Rectangle)",
                "Both require the exact same ribbon length",
                "Cannot be determined without diagonal"
            ]),
            1,
            "Perimeter of A = 4 × 6 = 24 cm. Perimeter of B = 2 × (12 + 3) = 30 cm. For shapes with the same area, elongated rectangles ALWAYS have a larger perimeter than a square!"
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "analytical",
            "A farmer has 100 meters of fencing wire. Which rectangular garden shape will give him the MAXIMUM POSSIBLE area to plant crops?",
            json.dumps([
                "A long rectangle of 40 m × 10 m (400 m²)",
                "A rectangle of 30 m × 20 m (600 m²)",
                "A perfect square of 25 m × 25 m (625 m²)",
                "A very long strip of 49 m × 1 m (49 m²)"
            ]),
            2,
            "For any fixed perimeter, the rectangle with equal sides (a SQUARE) always maximizes the enclosed area! 25 × 25 = 625 m²."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "numerical",
            "A square lawn of side 30 m is surrounded by an outside path of width 2 m. What is the area of this path?",
            json.dumps(["240 m²", "256 m²", "264 m²", "280 m²"]),
            1,
            "Outer side = 30 + 2(2) = 34 m. Outer Area = 34 × 34 = 1156 m². Inner Area = 30 × 30 = 900 m². Path Area = 1156 - 900 = 256 m²."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "numerical",
            "A right-angled triangle has perpendicular sides 6 cm and 8 cm (and hypotenuse 10 cm). What is the AREA of this triangle?",
            json.dumps(["24 cm²", "30 cm²", "40 cm²", "48 cm²"]),
            0,
            "In a right triangle, the two perpendicular sides serve as Base and Height. Area = ½ × Base × Height = ½ × 6 × 8 = 24 cm²."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "analytical",
            "If the perimeter of a square is numerically equal to its area (in cm and cm²), what is the side length of this square?",
            json.dumps(["2 units", "4 units", "8 units", "16 units"]),
            1,
            "Perimeter = 4s, Area = s². Setting 4s = s² => s² - 4s = 0 => s(s - 4) = 0. Since s > 0, side = 4 units."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "analytical",
            "Four square tiles each of side 5 cm are placed together in a 2×2 grid to form a larger square. What is the ratio of the perimeter of the larger square to the perimeter of one small tile?",
            json.dumps(["1 : 1", "2 : 1", "4 : 1", "16 : 1"]),
            1,
            "One small tile has Perimeter = 4 × 5 = 20 cm. Large square has side = 10 cm, Perimeter = 4 × 10 = 40 cm. Ratio = 40 : 20 = 2 : 1."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "numerical",
            "A rectangular courtyard 20 m long and 15 m broad is to be paved with bricks measuring 25 cm (0.25 m) by 12 cm (0.12 m). How many bricks are needed?",
            json.dumps(["5,000 bricks", "10,000 bricks", "12,500 bricks", "15,000 bricks"]),
            1,
            "Courtyard Area = 20 × 15 = 300 m². Brick Area = 0.25 × 0.12 = 0.03 m². Bricks needed = 300 / 0.03 = 10,000 bricks."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "numerical",
            "A wire in the shape of a square of side 22 cm is rebent into the shape of a circle. What is the radius of this circle? (Use π = 22/7)",
            json.dumps(["7 cm", "14 cm", "21 cm", "28 cm"]),
            1,
            "Wire length = Perimeter of square = 4 × 22 = 88 cm. Circumference of circle = 2 × π × r = 88 => 2 × (22/7) × r = 88 => (44/7) × r = 88 => r = 88 × (7/44) = 14 cm."
        ),
        (
            "Chapter 6: Perimeter and Area",
            3,
            "analytical",
            "If a rectangle has perimeter P and area A, what happens to P and A when all its linear side lengths are scaled up by a factor of k?",
            json.dumps([
                "P becomes kP and A becomes k²A",
                "Both P and A become k times larger",
                "P becomes k²P and A becomes kA",
                "Neither P nor A change"
            ]),
            0,
            "Perimeter is a 1-dimensional measurement, so it scales linearly by k (kP). Area is a 2-dimensional measurement, so it scales quadratically by k² (k²A)."
        )
    ]

    cursor.executemany("""
        INSERT INTO questions (chapter, tier, category, question_text, options, correct_index, explanation)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    """, sample_questions)


# =========================================================================
# STATIC ASSET SERVING
# =========================================================================
@app.route("/")
def serve_index():
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/dream-garden")
@app.route("/dream-garden/")
def serve_dream_garden():
    return send_from_directory(os.path.join(BASE_DIR, "dream-garden"), "index.html")


@app.route("/lines-angles")
@app.route("/lines-angles/")
def serve_lines_angles():
    return send_from_directory(os.path.join(BASE_DIR, "lines-angles"), "index.html")


@app.route("/chapters/ch<int:num>")
@app.route("/chapters/ch<int:num>/")
def serve_chapter_standalone(num):
    folder = os.path.join(BASE_DIR, "chapters", f"ch{num}")
    if os.path.exists(os.path.join(folder, "index.html")):
        return send_from_directory(folder, "index.html")
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/class7/ch<int:num>")
@app.route("/class7/ch<int:num>/")
def serve_class7_chapter_standalone(num):
    folder = os.path.join(BASE_DIR, "class7", f"ch{num}")
    if os.path.exists(os.path.join(folder, "index.html")):
        return send_from_directory(folder, "index.html")
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/class8/ch<int:num>")
@app.route("/class8/ch<int:num>/")
def serve_class8_chapter_standalone(num):
    folder = os.path.join(BASE_DIR, "class8", f"ch{num}")
    if os.path.exists(os.path.join(folder, "index.html")):
        return send_from_directory(folder, "index.html")
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/class9/ch<int:num>")
@app.route("/class9/ch<int:num>/")
def serve_class9_chapter_standalone(num):
    folder = os.path.join(BASE_DIR, "class9", f"ch{num}")
    if os.path.exists(os.path.join(folder, "index.html")):
        return send_from_directory(folder, "index.html")
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/class10/ch<int:num>")
@app.route("/class10/ch<int:num>/")
def serve_class10_chapter_standalone(num):
    folder = os.path.join(BASE_DIR, "class10", f"ch{num}")
    if os.path.exists(os.path.join(folder, "index.html")):
        return send_from_directory(folder, "index.html")
    return send_from_directory(BASE_DIR, "index.html")


@app.route("/<path:path>")
def serve_static(path):
    full = os.path.join(BASE_DIR, path)
    if os.path.isdir(full):
        idx = os.path.join(full, "index.html")
        if os.path.exists(idx):
            return send_from_directory(full, "index.html")
    if os.path.exists(full) and os.path.isfile(full):
        return send_from_directory(BASE_DIR, path)
    # Graceful fallback for unknown client routes
    return send_from_directory(BASE_DIR, "index.html")


# =========================================================================
# ADAPTIVE QUIZ API ENDPOINTS (DDA ENGINE)
# =========================================================================
@app.route("/api/quiz/next", methods=["GET"])
def get_next_question():
    student_name = request.args.get("student", "Aarav")
    exclude_param = request.args.get("exclude", "")
    force_tier = request.args.get("tier", None)

    exclude_ids = [int(x) for x in exclude_param.split(",") if x.strip().isdigit()]

    conn = get_db()
    cursor = conn.cursor()

    # Get student current tier
    cursor.execute("SELECT current_tier, score, streak FROM student_profiles WHERE name = ?", (student_name,))
    profile = cursor.fetchone()
    if not profile:
        cursor.execute("INSERT INTO student_profiles (name, current_tier, score, streak) VALUES (?, 1, 0, 0)", (student_name,))
        conn.commit()
        tier = 1
        score = 0
        streak = 0
    else:
        tier = profile["current_tier"]
        score = profile["score"]
        streak = profile["streak"]

    if force_tier and force_tier.isdigit():
        tier = int(force_tier)

    # 1. Try finding unused question in the target tier
    query = "SELECT id, chapter, tier, category, question_text, options FROM questions WHERE tier = ?"
    params = [tier]
    if exclude_ids:
        placeholders = ",".join("?" for _ in exclude_ids)
        query += f" AND id NOT IN ({placeholders})"
        params.extend(exclude_ids)
    query += " ORDER BY RANDOM() LIMIT 1"
    cursor.execute(query, params)
    q = cursor.fetchone()

    # 2. If tier questions are exhausted in this session, fallback to any tier avoiding excluded IDs
    if not q:
        query = "SELECT id, chapter, tier, category, question_text, options FROM questions WHERE 1=1"
        params = []
        if exclude_ids:
            placeholders = ",".join("?" for _ in exclude_ids)
            query += f" AND id NOT IN ({placeholders})"
            params.extend(exclude_ids)
        query += " ORDER BY RANDOM() LIMIT 1"
        cursor.execute(query, params)
        q = cursor.fetchone()

    # 3. If all 45 questions exhausted, fallback to any random question
    if not q:
        cursor.execute("SELECT id, chapter, tier, category, question_text, options FROM questions ORDER BY RANDOM() LIMIT 1")
        q = cursor.fetchone()

    conn.close()

    if not q:
        return jsonify({"error": "No questions found"}), 404

    return jsonify({
        "id": q["id"],
        "chapter": q["chapter"],
        "tier": q["tier"],
        "category": q["category"],
        "question_text": q["question_text"],
        "options": json.loads(q["options"]),
        "student_tier": tier,
        "student_score": score,
        "student_streak": streak
    })


@app.route("/api/quiz/submit", methods=["POST"])
def submit_answer():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON payload"}), 400
    student_name = str(data.get("student_name") or "Aarav").strip()[:80] or "Aarav"
    try:
        question_id = int(data.get("question_id", 0))
        selected_index = int(data.get("selected_index", -1))
        time_taken = max(0.0, min(60.0, float(data.get("time_taken", 60.0))))
    except (TypeError, ValueError):
        return jsonify({"error": "Invalid numeric parameters"}), 400
    if selected_index < -1 or selected_index > 3:
        return jsonify({"error": "selected_index out of range"}), 400

    conn = get_db()
    cursor = conn.cursor()

    # Fetch question details
    cursor.execute("SELECT * FROM questions WHERE id = ?", (question_id,))
    q = cursor.fetchone()
    if not q:
        conn.close()
        return jsonify({"error": "Invalid question ID"}), 400

    options_list = json.loads(q["options"])
    correct_index = q["correct_index"]
    correct_option_text = options_list[correct_index] if 0 <= correct_index < len(options_list) else ""

    is_correct = (selected_index == correct_index)
    current_tier = q["tier"]

    # Fetch student profile
    cursor.execute("SELECT * FROM student_profiles WHERE name = ?", (student_name,))
    profile = cursor.fetchone()
    score = profile["score"] if profile else 0
    streak = profile["streak"] if profile else 0

    # =========================================================================
    # DYNAMIC DIFFICULTY ADJUSTMENT (DDA) ALGORITHM:
    # 20 Questions test — Total 100 Marks. Each correct = +5, Each wrong/timeout = 0.
    # Fast (< 8.0s) & Correct: Level up immediately (Tier 1 -> 2, Tier 2 -> 3).
    # Normal Correct (8s to 20s): Streak +1, Level up after 2 consecutive correct.
    # Wrong / Timeout: Score = 0 (Do NOT add to score!). Level decreases (Tier 3 -> 2 -> 1)
    #                  to increase the proportion of Foundation questions!
    # =========================================================================
    score_earned = 0
    feedback_type = ""
    new_tier = current_tier

    if is_correct:
        score_earned = 5  # Exactly 5 marks per correct answer
        streak += 1
        if time_taken <= 8.0:
            feedback_type = "SUPER_FAST"
            if current_tier < 3:
                new_tier = current_tier + 1
        else:
            feedback_type = "CORRECT"
            if current_tier < 3 and streak >= 2:
                new_tier = current_tier + 1
    else:
        score_earned = 0  # 0 marks for wrong or timeout (do NOT add to score!)
        streak = 0
        if selected_index == -1 or time_taken >= 60.0:
            feedback_type = "TIMEOUT"
        else:
            feedback_type = "WRONG"

        # Demote level to give more foundation questions
        if current_tier > 1:
            new_tier = current_tier - 1

    score += score_earned

    # Record Attempt in Database
    cursor.execute("""
        INSERT INTO quiz_attempts (student_name, question_id, category, tier, selected_index, is_correct, time_taken, score_earned)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (student_name, question_id, q["category"], current_tier, selected_index, 1 if is_correct else 0, time_taken, score_earned))

    # Update Student Profile in Database
    cursor.execute("""
        UPDATE student_profiles
        SET current_tier = ?, score = ?, streak = ?, updated_at = CURRENT_TIMESTAMP
        WHERE name = ?
    """, (new_tier, score, streak, student_name))

    conn.commit()
    conn.close()

    tier_names = {1: "Level 1 (Foundation)", 2: "Level 2 (Intermediate)", 3: "Level 3 (Analytical Master)"}

    return jsonify({
        "is_correct": is_correct,
        "correct_index": correct_index,
        "correct_option_text": correct_option_text,
        "explanation": q["explanation"],
        "time_taken": time_taken,
        "score_earned": score_earned,
        "total_score": score,
        "streak": streak,
        "old_tier": current_tier,
        "new_tier": new_tier,
        "new_tier_name": tier_names.get(new_tier, f"Level {new_tier}"),
        "feedback_type": feedback_type
    })


@app.route("/api/student/<name>/analytics", methods=["GET"])
def get_student_analytics(name):
    conn = get_db()
    cursor = conn.cursor()

    # Overall stats
    cursor.execute("""
        SELECT 
            COUNT(*) AS total_attempted,
            SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) AS total_correct,
            AVG(time_taken) AS avg_time,
            SUM(score_earned) AS total_score
        FROM quiz_attempts
        WHERE student_name = ?
    """, (name,))
    summary = cursor.fetchone()

    # Category breakdown
    cursor.execute("""
        SELECT category,
               COUNT(*) AS attempted,
               SUM(CASE WHEN is_correct = 1 THEN 1 ELSE 0 END) AS correct
        FROM quiz_attempts
        WHERE student_name = ?
        GROUP BY category
    """, (name,))
    cat_rows = cursor.fetchall()
    categories = {row["category"]: {"attempted": row["attempted"], "correct": row["correct"]} for row in cat_rows}

    # Recent 10 attempts
    cursor.execute("""
        SELECT a.id, a.tier, a.category, a.is_correct, a.time_taken, a.score_earned, a.timestamp, q.question_text
        FROM quiz_attempts a
        JOIN questions q ON a.question_id = q.id
        WHERE a.student_name = ?
        ORDER BY a.timestamp DESC LIMIT 10
    """, (name,))
    recent = [dict(row) for row in cursor.fetchall()]

    # Student Profile
    cursor.execute("SELECT current_tier, score, streak FROM student_profiles WHERE name = ?", (name,))
    profile = cursor.fetchone()

    conn.close()

    total_att = summary["total_attempted"] or 0
    total_cor = summary["total_correct"] or 0
    accuracy = round((total_cor / total_att * 100), 1) if total_att > 0 else 0.0
    avg_speed = round(summary["avg_time"] or 0.0, 1)

    tier_names = {1: "Level 1: Foundation", 2: "Level 2: Intermediate", 3: "Level 3: Analytical Master"}

    return jsonify({
        "student_name": name,
        "current_tier": profile["current_tier"] if profile else 1,
        "current_tier_label": tier_names.get(profile["current_tier"] if profile else 1, "Level 1"),
        "total_score": profile["score"] if profile else 0,
        "streak": profile["streak"] if profile else 0,
        "total_attempted": total_att,
        "total_correct": total_cor,
        "accuracy_percent": accuracy,
        "avg_speed_seconds": avg_speed,
        "category_breakdown": categories,
        "recent_attempts": recent
    })


# =========================================================================
# AUTHENTICATION API ROUTES (DATABASE-PERSISTED)
# =========================================================================

@app.route("/api/auth/register", methods=["POST"])
def auth_register():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON payload"}), 400
    name = str(data.get("name") or "").strip()[:80]
    email = str(data.get("email") or "").strip().lower()[:120]
    password = str(data.get("password") or "").strip()
    try:
        grade = int(data.get("grade", 6))
    except (TypeError, ValueError):
        return jsonify({"error": "Class grade must be a number between 6 and 10."}), 400
    if grade < 6 or grade > 10:
        return jsonify({"error": "Class grade must be between 6 and 10."}), 400

    if not name:
        return jsonify({"error": "Please enter your full name."}), 400
    if not email:
        return jsonify({"error": "Please enter your email address."}), 400
    if not password:
        return jsonify({"error": "Please enter a secure password."}), 400
    if len(password) < 4:
        return jsonify({"error": "Password should be at least 4 characters long."}), 400

    conn = get_db()
    cursor = conn.cursor()

    # Check if email is already taken
    cursor.execute("SELECT id FROM users WHERE LOWER(email) = LOWER(?)", (email,))
    if cursor.fetchone():
        conn.close()
        return jsonify({"error": f"An account with email '{email}' already exists. Please sign in."}), 409

    # Check if exact name is already registered
    cursor.execute("SELECT id FROM users WHERE LOWER(name) = LOWER(?)", (name,))
    if cursor.fetchone():
        conn.close()
        return jsonify({"error": f"The student name '{name}' is already in use. Please enter your full name (e.g. '{name} Sharma')."}), 409

    # Insert new student into database with hashed password
    password_hash = generate_password_hash(password)
    cursor.execute("""
        INSERT INTO users (name, email, password, class_grade)
        VALUES (?, ?, ?, ?)
    """, (name, email, password_hash, grade))

    # Initialize student profile for adaptive quizzes
    cursor.execute("""
        INSERT OR IGNORE INTO student_profiles (name, current_tier, score, streak)
        VALUES (?, 1, 0, 0)
    """, (name,))

    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "message": f"Welcome, {name}! Your student account has been created.",
        "user": {
            "name": name,
            "email": email,
            "grade": grade,
            "tier": 1,
            "score": 0
        }
    }), 201


@app.route("/api/auth/login", methods=["POST"])
def auth_login():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON payload"}), 400
    identifier = str(data.get("identifier") or data.get("email") or "").strip()
    password = str(data.get("password") or "").strip()

    if not identifier:
        return jsonify({"error": "Please enter your email or username."}), 400
    if not password:
        return jsonify({"error": "Please enter your password."}), 400

    conn = get_db()
    cursor = conn.cursor()

    # Query users table by email OR by name
    cursor.execute("""
        SELECT * FROM users 
        WHERE LOWER(email) = LOWER(?) OR LOWER(name) = LOWER(?)
    """, (identifier, identifier))
    user = cursor.fetchone()

    if not user:
        conn.close()
        return jsonify({
            "error": f"Account '{identifier}' not found. Please verify your details or create a new student account."
        }), 404

    # Verify password hash (with seamless legacy upgrade if plaintext remained)
    stored_pw = user["password"] or ""
    is_hashed = stored_pw.startswith("scrypt:") or stored_pw.startswith("pbkdf2:")
    pw_ok = check_password_hash(stored_pw, password) if is_hashed else (stored_pw == password)
    if not pw_ok:
        conn.close()
        return jsonify({
            "error": "Incorrect password. Please verify and try again."
        }), 401
    if not is_hashed:
        cursor.execute("UPDATE users SET password = ? WHERE id = ?", (generate_password_hash(password), user["id"]))
        conn.commit()

    # Fetch profile telemetry
    cursor.execute("SELECT current_tier, score, streak FROM student_profiles WHERE LOWER(name) = LOWER(?)", (user["name"],))
    profile = cursor.fetchone()
    if not profile:
        cursor.execute("INSERT INTO student_profiles (name, current_tier, score, streak) VALUES (?, 1, 0, 0)", (user["name"],))
        conn.commit()
        tier = 1
        score = 0
    else:
        tier = profile["current_tier"]
        score = profile["score"]

    conn.close()

    return jsonify({
        "success": True,
        "message": f"Welcome back, {user['name']}!",
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "grade": user["class_grade"],
            "tier": tier,
            "score": score
        }
    }), 200


@app.route("/api/auth/students", methods=["GET"])
def auth_list_students():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT id, name, email, class_grade, created_at FROM users ORDER BY id ASC")
    rows = cursor.fetchall()
    conn.close()
    def mask_email(em):
        if "@" not in (em or ""):
            return "***"
        local, dom = em.split("@", 1)
        return (local[0] + "***@" + dom) if local else ("***@" + dom)
    return jsonify({
        "students": [
            {
                "id": r["id"],
                "name": r["name"],
                "email": mask_email(r["email"]),
                "grade": r["class_grade"],
                "created_at": r["created_at"]
            }
            for r in rows
        ]
    })


if __name__ == "__main__":
    init_db()
    print("==================================================")
    print("EduVerse Backend Server Started with SQLite DB!")
    print(f"Database Path: {DB_PATH}")
    print("Serving on: http://localhost:8000")
    print("==================================================")
    app.run(host="0.0.0.0", port=8000, debug=False)
