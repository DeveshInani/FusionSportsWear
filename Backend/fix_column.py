import pymysql
import os
from dotenv import load_dotenv

load_dotenv()

db_url = os.getenv("DATABASE_URL")
if not db_url:
    print("DATABASE_URL not found")
    exit(1)

# Extract credentials from mysql+pymysql://user:pass@host:port/dbname
try:
    # Basic parsing for mysql+pymysql://fusionsportswear:FusionSports%40333@127.0.0.1:3306/fusionSportsWear_db
    part2 = db_url.split("://")[1]
    credentials, rest = part2.split("@")
    user, password = credentials.split(":")
    # URL decode password if needed (e.g. %40 -> @)
    import urllib.parse
    password = urllib.parse.unquote(password)
    
    host_port, db_name = rest.split("/")
    host, port = host_port.split(":")
    
    conn = pymysql.connect(
        host=host,
        user=user,
        password=password,
        port=int(port),
        database=db_name
    )
    
    with conn.cursor() as cursor:
        print("Modifying column design_image to LONGTEXT...")
        cursor.execute("ALTER TABLE custom_orders MODIFY design_image LONGTEXT NOT NULL;")
        print("Success!")
    
    conn.commit()
    conn.close()

except Exception as e:
    print(f"Error: {e}")
