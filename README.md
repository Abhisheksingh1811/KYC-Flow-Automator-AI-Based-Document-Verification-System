# KYCFlow Automator — AI-Based Document Verification System

KYCFlow Automator is a lightweight AI-based KYC verification system that allows users to upload an identity document and a selfie for automated document validation, OCR-based text extraction, face matching, and verification status tracking.

The project is built as a small fintech-style automation system using a React frontend and FastAPI backend. It demonstrates how document processing, image validation, OCR, and face verification can be combined into a simple KYC workflow.

---

## Features

* Upload identity document and selfie images
* Validate uploaded document quality using OpenCV checks
* Extract text from ID documents using PyTesseract OCR
* Detect faces in ID document and selfie images
* Compare ID document face with selfie face
* Generate face match confidence score
* Store KYC verification records in a local database
* Display verification result on the frontend
* FastAPI Swagger/OpenAPI documentation
* React-based user interface for KYC submission

---

## Tech Stack

### Frontend

* React
* Vite
* Material UI
* JavaScript

### Backend

* FastAPI
* Python
* OpenCV
* PyTesseract
* Pillow
* SQLAlchemy
* SQLite

### Tools

* Swagger/OpenAPI
* Tesseract OCR
* Uvicorn

---

## Project Structure

```text
KYCFlow-Automator/
├── src/
│   ├── api/
│   │   ├── main.py
│   │   └── kyc_processor.py
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── KYCForm.jsx
│   │   │   │   └── KYCResponse.jsx
│   │   │   └── App.jsx
│   │   ├── package.json
│   │   └── vite.config.js
│   ├── models/
│   │   └── database.py
│   └── static/
├── requirements.txt
├── start_backend.py
├── kyc.db
└── README.md
```

---

## How It Works

1. User enters customer details.
2. User uploads an identity document image.
3. User uploads a selfie image.
4. Backend validates the uploaded document image.
5. OCR extracts text from the identity document.
6. OpenCV detects and compares faces from the document and selfie.
7. A confidence score is generated.
8. The verification result is returned to the frontend.
9. KYC record is stored in the local database.

---

## Backend Setup

### 1. Create virtual environment

```bash
python -m venv venv
```

### 2. Activate virtual environment

For Windows PowerShell:

```bash
.\venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

If any missing dependency error occurs, install these also:

```bash
pip install sqlalchemy pillow pytesseract aiofiles
```

---

## Tesseract OCR Setup

PyTesseract requires Tesseract OCR to be installed on the system.

For Windows, install Tesseract OCR and add it to PATH.

Common installation path:

```text
C:\Program Files\Tesseract-OCR
```

To temporarily add it to the current terminal:

```powershell
$env:Path += ";C:\Program Files\Tesseract-OCR"
```

Check installation:

```bash
tesseract --version
```

---

## Run Backend

From the project root:

```bash
python start_backend.py
```

Backend will run at:

```text
http://localhost:8000
```

Swagger/OpenAPI documentation:

```text
http://localhost:8000/docs
```

---

## Frontend Setup

Open a new terminal and move to the frontend folder:

```bash
cd src/frontend
```

Install frontend dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

---

## Test Data

Use the following sample values:

```text
Customer ID: KYC001
Full Name: Rahul Sharma
```

Upload:

```text
ID Document: A clear dummy ID card image
Selfie: A clear selfie image of the same person
```

For successful verification, make sure:

* The ID document image is clear
* The selfie is well-lit
* The same face is visible in both images
* The document image has readable text
* Images are not blurry or too dark

---

## API Endpoint

### Initiate KYC Verification

```http
POST /api/kyc/initiate
```

Request type:

```text
multipart/form-data
```

Form fields:

```text
customer_id
full_name
id_document
selfie
```

Sample response:

```json
{
  "status": "success",
  "message": "KYC verification completed successfully",
  "customer_id": "KYC001",
  "verification_status": "verified",
  "face_match_score": 93.76
}
```

---

## Current Implementation Status

Completed:

* React frontend
* FastAPI backend
* Document upload
* Selfie upload
* OCR text extraction
* OpenCV-based document validation
* Face detection and comparison
* Confidence score display
* SQLite-based KYC record storage
* Swagger/OpenAPI documentation

Planned enhancements:

* PostgreSQL migration
* Docker and Docker Compose setup
* Duplicate document upload detection
* Admin review dashboard
* Pending, approved, and rejected workflow
* Audit-ready KYC records
* Cleaner UI branding for KYCFlow Automator

---

## Future Scope

The current version is a working lightweight KYC verification prototype. It can be extended into a production-style KYC automation platform by adding PostgreSQL persistence, duplicate document checks, role-based admin review, Dockerized deployment, and audit logs.

---

## Resume Summary

**KYCFlow Automator — AI-Based Document Verification System**
**Technologies:** React, FastAPI, Python, OpenCV, PyTesseract, SQLite, Swagger/OpenAPI

Built a lightweight KYC verification system where users upload identity documents and selfies for OCR-based text extraction, document validation, face matching, and verification status tracking. Implemented OpenCV-based image quality checks, PyTesseract OCR extraction, face match scoring, and local KYC record persistence.

---

## Author

**Abhishek Singh**
