# Dockerfile for Background Remover Service (Optimized for Render)
FROM python:3.10-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    build-essential \
    libglib2.0-0 \
    libsm6 \
    libxext6 \
    libxrender-dev \
    libgomp1 \
    && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Expose port (Render assigns PORT dynamically)
EXPOSE 8000

# Start server with dynamic port binding
CMD uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000} --workers 1
