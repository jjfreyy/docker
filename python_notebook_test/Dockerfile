ARG PYTHON_VERSION=3.12.11

# Use official Python image
FROM python:${PYTHON_VERSION}-slim

# Set the directory inside the container
WORKDIR /usr/work

COPY requirements.txt ./

# Install Jupyter and common data science libraries
RUN pip install --no-cache-dir jupyter
RUN pip install --no-cache-dir -r requirements.txt

# Expose Jupyter port
EXPOSE 8888
