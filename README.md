# E-Commerce Product Recommender with LLM Explanations

This project is a MERN stack application that provides product recommendations enriched with LLM-generated explanations ("Why this product?").

## Features
- **Product Feed**: Browse products with essential details.
- **Recommendation Engine**: Suggests products based on user activity (Mocked/Simulated).
- **AI Explanations**: Uses Google Gemini to explain *why* a product is recommended.
- **Mock Mode**: Runs seamlessly even without a local MongoDB instance.

## Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (with fallback to In-Memory Mock)
- **AI**: Google Gemini Pro (via `@google/generative-ai`)

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- (Optional) MongoDB locally running on default port 27017

### Installation

1.  **Clone the repository** (if not already):
    ```bash
    git clone <repo-url>
    cd E-Commerce_Recommender
    ```

2.  **Install Dependencies**:
    ```bash
    # Backend
    cd server
    npm install

    # Frontend
    cd ../client
    npm install
    ```

3.  **Environment Setup**:
    - The `server/.env` file is pre-configured.
    - `GEMINI_API_KEY` is set.
    - `MONGO_URI` defaults to `mongodb://localhost:27017/ecommerce_recommender`.

### Running the App

1.  **Start the Backend**:
    ```bash
    cd server
    node index.js
    ```
    *Note: If MongoDB is not running, the server will start in **Mock Mode**, using local data files.*

2.  **Start the Frontend**:
    ```bash
    cd client
    npm run dev
    ```

3.  **Access the App**:
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
- `server/`: API logic, models, and LLM service.
- `client/`: Next.js frontend application.
- `server/data/`: Seed data for Mock Mode.

## Demo
- **Home Page**: See a list of products.
- **AI Insight**: Look for the "AI Insight" badge on product cards to see Gemini-generated explanations.
