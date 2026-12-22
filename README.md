# Candidate Assessment System (CAS)

A comprehensive AI-powered technical assessment platform designed to evaluate candidates' skills across various domains. This system streamlines the recruitment process by providing automated question generation, intelligent evaluation, and detailed performance analytics for modern hiring needs.

## Description

The traditional recruitment process faces several challenges in technical skill assessment:

• **Manual Question Creation**: HR teams spend countless hours creating domain-specific technical questions
• **Inconsistent Evaluation**: Subjective assessment leads to biased candidate evaluation
• **Limited Scalability**: Difficulty in conducting assessments for multiple candidates simultaneously
• **Lack of Detailed Analytics**: Insufficient insights into candidate strengths and improvement areas

Our solution addresses these challenges by:

• **Automated Question Generation**: AI generates 20+ comprehensive questions tailored to specific technical domains
• **Intelligent Assessment**: Advanced algorithms evaluate responses and provide detailed performance metrics
• **Scalable Platform**: Support for multiple concurrent assessments with real-time processing
• **Comprehensive Analytics**: Detailed candidate profiles with skill analysis and improvement recommendations

## Key Features

• **🎯 Dynamic Question Generation**: AI-powered creation of 20+ technical questions per assessment
• **📊 Multi-Level Evaluation**: Performance categorization (Excellent, Average, Beginner)
• **🧠 Intelligent Skill Analysis**: Detailed breakdown of candidate strengths and weaknesses
• **📈 Real-time Analytics**: Live performance tracking and comprehensive reporting
• **👑 Admin Dashboard**: Complete user management and assessment oversight
• **🔐 Secure Authentication**: Role-based access control with Firebase integration
• **📱 Responsive Design**: Optimized for desktop and mobile devices
• **⚡ Real-time Updates**: Live data synchronization across all components

## Technology Stack

**Frontend:**

- React.js with TypeScript
- Modern CSS with animations and responsive design
- Firebase Authentication & Firestore Database

**Backend:**

- FastAPI (Python web framework)
- Google Generative AI integration
- Uvicorn ASGI server
- Pydantic data validation

**AI & Analytics:**

- Advanced language models for question generation
- Intelligent assessment algorithms
- Performance analytics and reporting

## Requirements

**Software Requirements:**
- Python 3.10 or higher
- Node.js 16 or higher
- Modern web browser (Chrome, Firefox, Safari, Edge)
- developement python version = Python 3.12.2
  **Development Libraries:**
- FastAPI framework
- React.js ecosystem
- Firebase SDK
- Google AI libraries
- Axios HTTP client

**Platform Support:**

- Windows, macOS, Linux
- Cross-platform web deployment
- Cloud-ready architecture

**AI Models:**

- Google Generative AI models
- Natural language processing capabilities
- Advanced question generation algorithms

## Deployment

### Prerequisites Setup

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd candidate-assessment-system
   ```
2. **Install Python dependencies:**

   ```bash
   cd backend
   pip install -r requirements.txt
   ```
3. **Install Node.js dependencies:**

   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

4. **Configure Firebase:**
   - Update `frontend/src/firebase.ts` with your Firebase configuration
   - Set up Firestore database rules

### Running the Application

5. **Start the backend server:**

   ```bash
   # From backend directory
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```
6. **Start the frontend application:**

   ```bash
   # From frontend directory (new terminal)
   npm start
   ```
7. **Access the application:**

   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8000`
   - API Documentation: `http://localhost:8000/docs`

### Quick Start (Windows)

Alternatively, use the provided batch files:

```bash
# Start backend
double-click start_backend.bat

# Start frontend
double-click start_frontend.bat
```

## Conclusion

The Candidate Assessment System revolutionizes technical recruitment by combining AI-powered question generation with intelligent evaluation algorithms. This platform not only streamlines the hiring process but also provides valuable insights into candidate capabilities, making it an essential tool for modern HR teams. With its scalable architecture and comprehensive analytics, CAS represents the future of technical skill assessment in recruitment.
