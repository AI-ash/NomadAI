<div align="center">


# NomadAI ✈️
**Your personal AI travel guide. Stop researching, start exploring.**

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-14+-black.svg?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-App_Hosting-orange)](https://firebase.google.com/)

</div>

---

NomadAI is a smart web application that transforms the frustrating, time-consuming process of travel planning into a delightful, interactive experience. It leverages the power of generative AI to provide instant insights and build a fully personalized itinerary based on your unique interests and available time.

## ✨ Live Demo
<div align="center">
  <a href="https://studio--studio-2693852039-79f93.us-central1.hosted.app/" target="_blank">
  </a>
</div>

## 🤔 The Problem
The average traveler spends **over 10 hours** planning a single trip, browsing dozens of websites. This information overload leads to decision fatigue and stress, taking the joy out of the pre-travel experience. Generic guides don't cater to personal tastes, and valuable vacation time is wasted on research instead of creating memories.

## 💡 The Solution
NomadAI acts as your intelligent co-pilot. By combining real-world location data with the creative power of AI, it delivers a custom-built plan in just a few clicks.

* **Instant Engagement:** Get a unique "Fun Fact" the moment you enter a location.
* **Interactive Discovery:** Browse curated hotspots with fun, AI-generated teasers.
* **Personalized Itineraries:** Turn your selections into a logical, step-by-step plan tailored to your schedule.

## 🚀 Key Features
* 🌍 **Location-Aware Insights:** Get instant information on any city.
* 👆 **Interactive Card Selection:** Easily tap to choose your interests.
* 🤖 **AI-Powered Itinerary Generation:** Let the AI build your perfect day.
* ⏰ **Time-Aware Planning:** Specify your trip duration for a realistic schedule.
* 📱 **Fully Responsive Design:** Plan your trip on any device.

## 🛠️ Tech Stack & Architecture
This application is built with a modern, full-stack JavaScript architecture using the **Next.js** framework. This approach allows for server-side rendering, excellent performance, and a seamless development experience by keeping the frontend and backend logic in a unified codebase.

| Category          | Technology                               |
| ----------------- | ---------------------------------------- |
| **Framework** | Next.js (App Router)                     |
| **Language** | TypeScript                               |
| **UI Library** | React                                    |
| **Styling** | Tailwind CSS                             |
| **UI Components** | ShadCN UI, Lucide React (Icons)          |
| **AI Engine** | Genkit (powered by Google Gemini)        |
| **State Management**| Zustand                                  |
| **Forms** | React Hook Form & Zod (for validation)   |
| **Deployment** | Firebase App Hosting                     |



## 🎨 Design Philosophy
Our design is clean, calm, and intuitive, ensuring the focus is on the user's journey.

* **Colors:** A trustworthy blue palette with a vibrant orange accent for calls to action.
* **Typography:** 'PT Sans' for its excellent readability and modern feel.
* **UI:** A card-based layout with minimalist icons for a structured, clutter-free experience.

---

## ⚙️ Getting Started
To get a local copy up and running, follow these simple steps.

### Prerequisites
* Node.js (v18+) and npm installed
* Firebase CLI installed (`npm install -g firebase-tools`)

### Installation & Setup
1.  **Clone the repo:**
    ```bash
    git clone [https://github.com/your-username/NomadAI.git](https://github.com/your-username/NomadAI.git)
    cd NomadAI
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    * Create a file named `.env.local` in the root of the project.
    * Add your Google Gemini API key:
        ```
        GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
        ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🚀 Deployment
This app is configured for easy deployment using **Firebase App Hosting**.

1.  **Login to Firebase:**
    ```bash
    firebase login
    ```
2.  **Initialize Firebase:**
    ```bash
    firebase init hosting
    ```
    * Select "Use an existing project" and choose your Firebase project.
    * When asked about the public directory, enter `.next`.
    * Configure as a single-page app by selecting "Yes".

3.  **Deploy:**
    ```bash
    firebase deploy --only hosting
    ```
    Firebase App Hosting will automatically detect the Next.js framework, build your application, and deploy it.

## 🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

Please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.
