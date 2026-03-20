import sqlite3
import os

# Assuming sqlite for local dev as it's common for these setups
# Let's find the db file. Usually it's in the backend folder or app folder.
db_paths = [
    "app.db",
    "backend/app.db",
    "Fusion-SportsWear.db",
    "sql_app.db"
]

found_db = None
for path in db_paths:
    if os.path.exists(path):
        found_db = path
        break

if not found_db:
    # Try searching for any .db file
    for root, dirs, files in os.walk("."):
        for file in files:
            if file.endswith(".db"):
                found_db = os.path.join(root, file)
                break
        if found_db: break

if found_db:
    print(f"Found database at: {found_db}")
    try:
        conn = sqlite3.connect(found_db)
        cursor = conn.cursor()
        
        # Check if quantity column exists
        cursor.execute("PRAGMA table_info(enquiries)")
        columns = [row[1] for row in cursor.fetchall()]
        
        if "quantity" not in columns:
            print("Adding 'quantity' column to 'enquiries' table...")
            cursor.execute("ALTER TABLE enquiries ADD COLUMN quantity INTEGER DEFAULT 1")
            conn.commit()
            print("Successfully added 'quantity' column.")
        else:
            print("'quantity' column already exists.")
            
        conn.close()
    except Exception as e:
        print(f"Error patching database: {e}")
else:
    print("Could not find database file to patch. Please ensure the backend has run at least once.")
