# SakshamMeet

Where Bhakti Meets Technology. A secure, premium video meeting platform tailored for spiritual communities, built with React, Firebase, and Jitsi Meet.

## Prerequisites
- Node.js (v16+)
- Firebase Account

## Step-by-Step Setup Instructions

### 1. Firebase Setup (Crucial)
You need to create a Firebase project to handle user authentication and database storage.

1. Go to the [Firebase Console](https://console.firebase.google.com/) and click **Add Project**.
2. Name it "SakshamMeet" and disable Google Analytics (not needed for now).
3. Once created, click on the **Web** icon (`</>`) to add a web app to your project.
4. Name the app "SakshamMeet Web" and click Register.
5. Copy the `firebaseConfig` object provided.
6. Open `src/firebase.js` in your code editor and replace the placeholder `firebaseConfig` with your actual values.

### 2. Enable Authentication (Google Sign-In)
1. In the Firebase Console, go to **Build -> Authentication**.
2. Click **Get Started**, then go to the **Sign-in method** tab.
3. Click on **Google**, enable it, and select your support email. Save it.

### 3. Enable Firestore Database
1. Go to **Build -> Firestore Database**.
2. Click **Create database**. Start in **Test mode** (so we can test easily without complex security rules initially) and choose a location. Click Enable.

### 4. Running the Project Locally
Now that Firebase is set up, run the project:

```bash
# 1. Open a terminal in the project directory
cd "Saksham meet"

# 2. Install all dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will run at `http://localhost:5173`.

## Features
- **Google Sign-In**: Secure authentication using Firebase.
- **Premium UI**: Deep blue and saffron theme with glassmorphism design.
- **Video Meetings**: Powered by Jitsi Meet React SDK.
- **Host Controls**: The creator of the meeting (who joins first) becomes the moderator automatically on the public Jitsi server.
