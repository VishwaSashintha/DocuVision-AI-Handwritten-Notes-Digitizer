# DocuVision AI - Handwritten Notes Digitizer

DocuVision AI is a full-stack intelligent document digitization platform that transforms handwritten notes and documents into editable, structured digital text using state-of-the-art computer vision, OCR, and Natural Language Processing (NLP) models.

---

## Key Features

- **Neural Handwriting Recognition**: Deep learning OCR pipeline utilizing TrOCR and EasyOCR models to accurately transcribe diverse handwriting styles.
- **Image Preprocessing**: OpenCV-powered preprocessing including contrast enhancement, binarization, and noise reduction for optimized recognition.
- **AI-Powered Summarization**: Abstractive summarization powered by NLP models (Flan-T5) to extract key takeaways, executive summaries, and action items.
- **Interactive Dual-Pane Workspace**: Side-by-side document image preview and rich-text editor for seamless review and verification.
- **Document Export**: One-click export to formatted Microsoft Word (.docx) documents with structured sections and metadata.
- **Real-Time Cloud Synchronization**: Secure user authentication and document persistence powered by Firebase Realtime Database.
- **Modern Responsive UI**: Built with React and Tailwind CSS, featuring glassmorphism aesthetics, responsive layouts, and light/dark theme support.

---

## System Architecture

The project consists of three main modules:

1. **Frontend (`hand2text-pro/`)**
   - Framework: React 18, Vite, Tailwind CSS
   - Icons & UI: Lucide React, React Hot Toast
   - Rich Text Editing: React Quill
   - Cloud Services: Firebase Authentication and Realtime Database SDK

2. **Backend API (`backend/`)**
   - Framework: FastAPI, Uvicorn (ASGI)
   - ML & Vision: PyTorch, HuggingFace Transformers, OpenCV, EasyOCR, PySpellChecker
   - Document Generation: python-docx
   - Authentication & Database: Firebase Admin SDK

3. **Machine Learning Pipeline (`model/`)**
   - Preprocessing: Grayscale conversion, CLAHE contrast adjustment, perspective rectification
   - Sequence Recognition: Vision Transformer / CRNN model architecture for handwriting transcription
   - NLP Post-processing: Spell correction and abstractive summarization

---

## Machine Learning Pipeline

```
[ Upload Handwritten Image ]
             │
             ▼
[ 1. Image Preprocessing (OpenCV / CLAHE) ]
             │
             ▼
[ 2. Text Line Detection & Segmentation ]
             │
             ▼
[ 3. Handwriting OCR (TrOCR / CRNN) ]
             │
             ▼
[ 4. Post-processing & Spell Correction ]
             │
             ▼
[ 5. Abstractive NLP Summarization (Flan-T5) ]
             │
             ▼
[ Interactive Dual-Pane Editor & Word Export ]
```

---

## Directory Structure

```
DocuVision_AI_Submission/
├── backend/
│   ├── config/
│   │   └── firebase.py          # Firebase Admin SDK initialization
│   ├── routers/
│   │   ├── documents.py         # Document CRUD and Word (.docx) export routes
│   │   ├── summarize.py         # NLP summarization routes
│   │   └── transcribe.py        # Image transcription and OCR routes
│   ├── services/
│   │   ├── ocr_service.py       # Core handwriting recognition logic
│   │   └── summarizer.py        # Abstractive summarization service
│   ├── .env                     # Backend environment configuration
│   ├── main.py                  # FastAPI application entry point
│   └── requirements.txt         # Python dependencies
├── hand2text-pro/
│   ├── src/
│   │   ├── components/          # React components (Dashboard, Editor, Modals, etc.)
│   │   ├── config/              # Frontend Firebase configuration
│   │   ├── context/             # React Contexts (App, Auth, Theme)
│   │   ├── pages/               # Application pages
│   │   ├── services/            # Axios API clients
│   │   ├── App.jsx              # Root component
│   │   ├── index.css            # Tailwind & global stylesheet
│   │   └── main.jsx             # Vite entry point
│   ├── package.json             # Node dependencies
│   ├── tailwind.config.js       # Tailwind CSS configuration
│   └── vite.config.js           # Vite build configuration
├── model/                       # Pre-trained ML model assets
├── .gitignore                   # Git ignore configuration
└── README.md                    # Project documentation
```

---

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+ and npm
- Firebase Project credentials

---

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. Install required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Configure environment variables in `backend/.env`:
   ```env
   FIREBASE_SERVICE_ACCOUNT_PATH=../path-to-your-firebase-adminsdk.json
   DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
   MODEL_PATH=../model/My_Ultimate_Model.zip
   ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
   DEBUG=true
   ```

5. Start the backend development server:
   ```bash
   python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

   The backend API will be running at `http://localhost:8000`.
   Interactive API documentation is available at `http://localhost:8000/docs`.

---

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd hand2text-pro
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

   The application will be accessible at `http://localhost:3000`.

---

## API Endpoints Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/transcribe` | Transcribes uploaded handwritten image file |
| POST | `/api/summarize` | Generates summary, key points, and action items from text |
| POST | `/api/documents/export-docx` | Generates and downloads formatted Microsoft Word document |
| GET | `/api/documents` | Retrieves list of user's saved digitized documents |
| POST | `/api/documents` | Saves digitized document to Firebase database |
| DELETE | `/api/documents/{doc_id}` | Deletes a document by ID |

---

## License & Author

Developed by Vishwa Sashintha as part of the DocuVision AI Project.
