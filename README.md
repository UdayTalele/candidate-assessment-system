# MCQ Assessment Platform

A full-stack web application that generates MCQ questions based on user topics, evaluates their knowledge, and provides personalized study materials using Google Gemini AI.

## Features

- 🧠 **Topic-based MCQ Generation**: Enter any topic and get 8 relevant questions
- 📊 **Smart Assessment**: Evaluates performance and categorizes knowledge level
- 📚 **Personalized Study Materials**: Get YouTube channels, courses, books, and websites
- 🎯 **Three Performance Levels**: Excellent, Average, and Beginner with tailored recommendations
- 💻 **Modern UI**: Clean, responsive React interface

## Tech Stack

**Backend:**
- FastAPI (Python web framework)
- Google Gemini AI API
- Uvicorn (ASGI server)
- Pydantic (data validation)

**Frontend:**
- React.js with TypeScript
- Axios (HTTP client)
- Modern CSS with responsive design

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- Google Gemini API key

### 1. Get Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key for later use

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Update the `.env` file with your Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. Start the backend server:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

### 4. Quick Start (Windows)
Alternatively, use the provided batch files:
- Double-click `start_backend.bat` to start the backend
- Double-click `start_frontend.bat` to start the frontend

## Usage

1. **Enter Topic**: Type any subject you want to be assessed on
2. **Take Quiz**: Answer 8 multiple-choice questions
3. **Get Results**: View your score and performance level
4. **Study Materials**: Receive personalized learning resources

## Performance Levels

- **🏆 Excellent (87.5%+)**: Advanced topics and challenging resources
- **👍 Average (50-75%)**: Targeted improvement materials for weak areas
- **📚 Beginner (<50%)**: Comprehensive foundational learning resources

## API Endpoints

- `POST /api/generate-mcq`: Generate MCQ questions for a topic
- `POST /api/submit-answers`: Submit answers and get assessment results
- `GET /health`: Health check endpoint

## Project Structure

```
project/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   └── schemas.py
│   │   ├── routes/
│   │   │   └── quiz.py
│   │   └── services/
│   │       ├── gemini_service.py
│   │       └── assessment_service.py
│   ├── main.py
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TopicInput.tsx
│   │   │   ├── QuizInterface.tsx
│   │   │   └── ResultsPage.tsx
│   │   ├── App.tsx
│   │   ├── api.ts
│   │   └── types.ts
│   └── package.json
├── start_backend.bat
├── start_frontend.bat
└── README.md
```

## Troubleshooting

**Backend Issues:**
- Ensure Python 3.8+ is installed
- Check if Gemini API key is correctly set in `.env`
- Verify all dependencies are installed

**Frontend Issues:**
- Ensure Node.js 16+ is installed
- Check if backend is running on port 8000
- Clear browser cache if needed

**API Issues:**
- Verify Gemini API key is valid and has quota
- Check network connectivity
- Review backend logs for detailed error messages

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.