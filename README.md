# Embr - Where Sparks Become Stories

Embr is a premium dating application designed to move beyond superficial swipes and foster deeper connections. It features a luxurious, modern interface and leverages AI to help users initiate meaningful conversations.

![Embr Landing Page](https://storage.googleapis.com/aip-dev-images/preview.png)

## ✨ Key Features

- **Luxurious User Experience:** A premium, modern interface with smooth animations and a sophisticated dark theme designed to feel inviting and high-end.
- **Interactive Match-Finding:** A cinematic, swipe-based dashboard for discovering potential connections in an engaging way.
- **AI-Powered Icebreakers:** Genkit-powered suggestions to help users break the ice and start meaningful conversations based on shared interests.
- **Real-time Chat:** Seamlessly engage in conversations with your matches in a beautifully designed chat interface.
- **Secure Onboarding:** A multi-step onboarding process with client-side face detection for fast and private photo verification.
- **Firebase Authentication:** Secure user sign-up and sign-in with email/password, Google, and Apple providers.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **AI Integration:** [Google's Genkit](https://firebase.google.com/docs/genkit)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Authentication:** [Firebase Authentication](https://firebase.google.com/docs/auth)

## 🛠️ Getting Started

Follow these instructions to get a local copy of the project up and running for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or later)
- [npm](https://www.npmjs.com/)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/embr.git
    cd embr
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Set up Firebase:**
    - Create a new project in the [Firebase Console](https://console.firebase.google.com/).
    - In your project settings, add a new Web App.
    - Copy the `firebaseConfig` object.
    - Create a `.env` file in the root of your project and populate it with your Firebase config values. The project is already configured to use these environment variables.

    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

### Running the Application

1.  **Start the development server:**
    ```sh
    npm run dev
    ```

2.  Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🤖 AI Development

The application uses Genkit for its AI features. To run the Genkit development server for testing flows locally:

```sh
npm run genkit:dev
```

This will start the Genkit development UI, where you can test and monitor your AI flows.
