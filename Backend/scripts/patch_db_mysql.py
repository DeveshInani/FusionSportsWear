import pymysql
import os
from urllib.parse import urlparse

# DATABASE_URL=mysql+pymysql://fusionadmin:FusionSports%40333@127.0.0.1:3306/fusionSportsWear_db
DATABASE_URL = "mysql+pymysql://fusionadmin:FusionSports%40333@127.0.0.1:3306/fusionSportsWear_db"

def patch_db():
    print("Attempting to patch MySQL database...")

    print("patched_db_mysql.py")
    try:
        # Extract connection info
        # Strip mysql+pymysql://
        url = DATABASE_URL.split("://")[1]
        user_pass, host_db = url.split("@")
        user, password = user_pass.split(":")
        host_port, db_name = host_db.split("/")
        host, port = host_port.split(":") if ":" in host_port else (host_port, 3306)
        
        # Unquote password (FusionSports%40333 -> FusionSports@333)
        from urllib.parse import unquote
        password = unquote(password)
        
        connection = pymysql.connect(
            host=host,
            user=user,
            password=password,
            database=db_name,
            port=int(port)
        )
        
        with connection.cursor() as cursor:
            # Check if column exists
            cursor.execute("DESCRIBE enquiries")
            columns = [column[0] for column in cursor.fetchall()]
            
            if "quantity" not in columns:
                print("Adding 'quantity' column to 'enquiries' table...")
                cursor.execute("ALTER TABLE enquiries ADD COLUMN quantity INT DEFAULT 1")
                connection.commit()
                print("Successfully added 'quantity' column.")
            else:
                print("'quantity' column already exists.")
                
        connection.close()
    except Exception as e:
        print(f"Error patching MySQL database: {e}")
        print("Manual fix: Run 'ALTER TABLE enquiries ADD COLUMN quantity INT DEFAULT 1;' in your MySQL terminal.")

if __name__ == "__main__":
    patch_db()
