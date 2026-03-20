import os
import sys
from logging.config import fileConfig
from dotenv import load_dotenv

from sqlalchemy import engine_from_config
from sqlalchemy import pool

from alembic import context

# Load .env so DATABASE_URL is available
# Use absolute path to be sure
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
load_dotenv(os.path.join(BASE_DIR, ".env"))

# Add Backend to path so `app.*` imports work
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

# Import Base and all models (so Alembic can autogenerate)
# Using consistent casing: app.infrastructure
from app.infrastructure.database import Base
from app.infrastructure.models import *


# Alembic Config object
config = context.config

# Override sqlalchemy.url from environment variable
if "DATABASE_URL" in os.environ:
    # Use .replace("%", "%%") to escape percent signs for SafeConfigParser
    db_url = os.environ["DATABASE_URL"].replace("%", "%%")
    config.set_main_option("sqlalchemy.url", db_url)

# Set up logging
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Target metadata for autogenerate
target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )
    with connectable.connect() as connection:
        context.configure(
            connection=connection, target_metadata=target_metadata
        )
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
