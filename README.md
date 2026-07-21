# TMH GenAI Healthcare System

A full-stack GenAI-powered healthcare management system designed to provide AI-assisted clinical support and manage essential hospital information through a modern and responsive web interface.

## Project Overview

The TMH GenAI Healthcare System integrates Generative AI with a hospital management platform. It provides an AI-powered healthcare assistant along with modules for managing patient records, appointments, diagnostics, medications, and medical reports.

The AI assistant uses a locally running Large Language Model through Ollama, while patient and hospital-related information is managed using a Node.js, Express, and MongoDB backend.

## Features

- AI-powered healthcare assistant
- New Chat, Current Chat, and Chat History
- Patient registration and patient summary
- Patient record management
- Appointment management
- Diagnostic record management
- Medication management
- Medical report management
- Interactive hospital dashboard
- Search and navigation functionality
- Voice input support
- Responsive design for desktop and mobile devices

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- SweetAlert2

### Backend
- Node.js
- Express.js
- REST APIs

### Database
- MongoDB
- Mongoose

### Generative AI
- Ollama
- Llama LLM

## System Architecture

The application follows a full-stack layered architecture:

User → React Frontend → Express/Node.js Backend → MongoDB / Ollama LLM → API Response → User Interface

The React frontend handles user interaction and navigation. The Express backend processes API requests and communicates with MongoDB for data storage and Ollama for AI-generated responses.

## Main Modules

### Dashboard
Provides an overview of patients, appointments, reports, AI consultations, and appointment statistics.

### AI Assistant
Allows users to interact with the GenAI healthcare assistant and provides AI-generated responses for healthcare-related queries.

### Patient Records
Stores and displays patient information and medical details.

### Appointments
Allows appointment information to be created and managed.

### Diagnostics
Manages diagnostic tests and related patient information.

### Medications
Stores and manages medication-related records.

### Reports
Allows medical reports to be created, stored, and viewed.

## Installation and Setup

### 1. Clone the repository

git clone <repository-url>

### 2. Install frontend dependencies

cd frontend
npm install

### 3. Install backend dependencies

cd ../backend
npm install

### 4. Configure environment variables

Create a `.env` file inside the backend folder and add the required MongoDB configuration.

### 5. Start Ollama

Make sure Ollama is installed and the required Llama model is available locally.

### 6. Start the backend

npm start

### 7. Start the frontend

Open another terminal:

cd frontend
npm start

The application will run on:

http://localhost:3000

## Security and Privacy

Environment files and sensitive credentials are excluded from the GitHub repository using `.gitignore`. The project should only use demonstration or test patient data and should not store real confidential patient information.

## Future Enhancements

- User authentication and role-based access
- Advanced AI-assisted clinical support
- Improved patient history analysis
- PDF report generation
- Cloud deployment
- Notifications and reminders
- Enhanced security and data protection

## Disclaimer

This project is developed for educational and demonstration purposes. The AI assistant is not a replacement for professional medical diagnosis, treatment, or clinical decision-making.

## Author

**Name:** __________  
**Institution:** __________  
**Department:** __________  

## Acknowledgement

This project was developed as part of an internship project focused on exploring the implementation of Generative AI in healthcare applications.
