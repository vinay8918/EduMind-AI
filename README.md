# EduMind AI – AI-Powered Learning and Knowledge Assistant

EduMind AI is an AI-powered learning assistant that helps users upload PDF documents and ask questions based on their content.

The application uses Retrieval-Augmented Generation (RAG) to retrieve relevant information from uploaded documents and generate answers using Google's Gemini API.

## Features

- Upload PDF documents.
- Extract and process document content.
- Split documents into smaller chunks for retrieval.
- Ask questions about uploaded documents.
- Generate AI-based answers using Gemini.
- View uploaded documents.
- React-based user interface.

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Python
- FastAPI
- REST API

**AI and RAG**
- Retrieval-Augmented Generation (RAG)
- Google Gemini API
- Document processing and text chunking

## Project Structure

```text
EduMind-AI/
├── backend/
│   ├── app/
│   ├── requirements.txt
│   └── ...
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
├── .gitignore
└── README.md
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/vinay8918/EduMind-AI.git
cd EduMind-AI
```

### 2. Set up the backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the FastAPI server using your project's FastAPI entry point.

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Author

**Bandela Vinay**

GitHub: https://github.com/vinay8918

## Project

EduMind AI – AI-Powered Learning and Knowledge Assistant