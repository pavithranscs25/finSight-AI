# FinSight AI 💰
### AI-Powered Personal Finance Analyzer

FinSight AI is an AI-powered personal finance analysis application that helps users manage their income and expenses, understand spending patterns, and gain meaningful financial insights using machine learning.

The application combines a React frontend, Spring Boot backend, PostgreSQL database, and a Python-based ML service to provide a unified financial analysis experience.

## 🚀 Features

- **Google Authentication** – Secure user authentication using Google OAuth and JWT.
- **Interactive Dashboard** – View total income, expenses, account balance, and recent transactions.
- **Transaction Management** – Manage and track income and expense transactions.
- **CSV Import** – Import financial transactions through CSV files.
- **Financial Analytics** – Visualize spending patterns and analyze financial activity.
- **AI-Powered Insights** – Generate personalized financial insights based on transaction history.
- **Anomaly Detection** – Identify unusual expense patterns using Isolation Forest.
- **Expense Categorization** – Categorize expenses using TF-IDF and Multinomial Naive Bayes.
- **Rule-Based Analysis** – Generate additional insights based on income and expense patterns.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Tailwind CSS |
| Backend | Java 21, Spring Boot, Spring Security, Spring Data JPA |
| Database | PostgreSQL (Neon) |
| ML Service | Python, FastAPI, Scikit-learn |
| Authentication | Google OAuth, JWT |
| API Communication | REST APIs |

## 🧠 Machine Learning Approach

FinSight AI uses the following techniques to analyze financial transactions:

**1. Anomaly Detection – Isolation Forest**
- Identifies unusual expense patterns.
- Helps detect transactions that differ from normal spending behavior.

**2. Expense Categorization – TF-IDF + Multinomial Naive Bayes**
- Processes transaction descriptions using TF-IDF.
- Uses a Naive Bayes classifier to suggest expense categories.

**3. Rule-Based Financial Insights**
- Analyzes income and expense relationships.
- Generates insights based on spending ratios and financial balance.

## 🏗️ System Architecture

The application follows a modular architecture:

```text
React Frontend
      |
      | REST API Requests
      v
Spring Boot Backend
      |
      |--------------------|
      v                    v
PostgreSQL Database    Python ML Service
(Neon)                 (FastAPI)
                           |
                           v
                    Machine Learning
                    & Financial Analysis
```

## 📁 Project Structure

```text
FinSight-AI/
│
├── client/                  # React frontend
│
├── server/                  # Spring Boot backend
│
├── ml-service/              # Python ML service
│
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Java 21
- Maven
- Node.js and npm
- Python 3.10+
- PostgreSQL / Neon PostgreSQL account

### 1. Clone the Repository

```bash
git clone https://github.com/pavithranscs25/finSight-AI.git
cd finSight-AI
```

### 2. Run the Backend

Navigate to the backend directory:

```bash
cd server
```

Configure your application properties and environment variables, including database credentials, Google OAuth credentials, and JWT configuration.

Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

On Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

### 3. Run the ML Service

Navigate to the ML service directory:

```bash
cd ml-service
```

Create and activate a virtual environment, then install the project dependencies:

```bash
python -m venv venv
```

Activate on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 4. Run the Frontend

Navigate to the frontend directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## 🔐 Environment Configuration

Configure the required environment variables and application properties before running the application.

These include:

- PostgreSQL database URL, username, and password.
- Google OAuth Client ID.
- JWT secret and expiration.
- ML service base URL.
- Frontend API base URL.

**Note:** Never commit API keys, passwords, JWT secrets, or other sensitive credentials to GitHub.

## 🎯 Project Objective

The goal of FinSight AI is to simplify personal finance analysis by combining secure full-stack application development with machine learning techniques, helping users better understand their financial activities and spending habits.

---

**Built with ❤️ using Java, Spring Boot, React, Python, and Machine Learning.**