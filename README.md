NomadAI ✈️
Your personal AI travel guide. Stop researching, start exploring.

</div>

NomadAI is a smart web application that transforms the frustrating, time-consuming process of travel planning into a delightful, interactive experience. It leverages the power of generative AI to provide instant insights and build a fully personalized itinerary based on your unique interests and available time.

✨ Live Demo
<div align="center">
<img src="https://i.imgur.com/your-demo-gif.gif" alt="NomadAI Live Demo GIF" width="800"/>
</div>

🤔 The Problem
The average traveler spends over 10 hours planning a single trip, browsing dozens of websites. This information overload leads to decision fatigue and stress, taking the joy out of the pre-travel experience. Generic guides don't cater to personal tastes, and valuable vacation time is wasted on research instead of creating memories.

💡 The Solution
NomadAI acts as your intelligent co-pilot. By combining real-world location data with the creative power of AI, it delivers a custom-built plan in just a few clicks.

Instant Engagement: Get a unique "Fun Fact" the moment you enter a location.

Interactive Discovery: Browse curated hotspots with fun, AI-generated teasers.

Personalized Itineraries: Turn your selections into a logical, step-by-step plan tailored to your schedule.

🚀 Key Features
🌍 Location-Aware Insights: Get instant information on any city.

👆 Interactive Card Selection: Easily tap to choose your interests.

🤖 AI-Powered Itinerary Generation: Let the AI build your perfect day.

⏰ Time-Aware Planning: Specify your trip duration for a realistic schedule.

📱 Fully Responsive Design: Plan your trip on any device.

🛠️ Tech Stack & Architecture
We use a modern, decoupled architecture to ensure scalability and performance, all while staying within a free-tier model.

Category	Technology
Frontend	HTML5, CSS3, JavaScript, hosted on Firebase Hosting
Backend	Python with FastAPI, running on Google Cloud Run
Authentication	Firebase Authentication (Google Sign-In)
AI Engine	Google Gemini API
Location Data	Google Maps Platform API (Places & Geocoding)

Export to Sheets
<div align="center">

<a link="https://studio--studio-2693852039-79f93.us-central1.hosted.app/">
</div>

🎨 Design Philosophy
Our design is clean, calm, and intuitive, ensuring the focus is on the user's journey.

Colors: A trustworthy blue palette with a vibrant orange accent for calls to action.

Typography: 'PT Sans' for its excellent readability and modern feel.

UI: A card-based layout with minimalist icons for a structured, clutter-free experience.

<div align="center">
<img src="https://i.imgur.com/your-design-style-guide.png" alt="NomadAI Design Style Guide" width="600"/>
</div>

⚙️ Getting Started
To get a local copy up and running, follow these simple steps.

Prerequisites
Node.js and npm installed

Python 3.9+ and pip installed

Google Cloud SDK (gcloud CLI) installed

Firebase CLI installed (npm install -g firebase-tools)

Installation & Setup
Clone the repo:

Bash

git clone https://github.com/your-username/NomadAI.git
cd NomadAI
Setup Backend (Python on Cloud Run):

Navigate to the backend directory.

Create a virtual environment and install dependencies:

Bash

python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`
pip install -r requirements.txt
Create a .env file and add your API keys:

GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY"
Run the app locally:

Bash

uvicorn main:app --reload
Setup Frontend (Firebase Hosting):

Navigate to the frontend directory.

Initialize Firebase (if not already done):

Bash

firebase init hosting
Update the script.js file with your local backend URL (http://127.0.0.1:8000) for testing.

🚀 Deployment
Deploy Backend:

From the backend directory, deploy to Google Cloud Run:

Bash

gcloud run deploy nomadai-backend --source . --allow-unauthenticated
Remember to set the environment variables in the Cloud Run service configuration!

Deploy Frontend:

Update your frontend/script.js with the deployed backend URL from the step above.

From the frontend directory, deploy to Firebase Hosting:

Bash

firebase deploy --only hosting
🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.

Please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

📜 License
Distributed under the MIT License. See LICENSE for more information.