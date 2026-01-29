# Buenos Aires Daily - News Website

A modern news website built with React and Node.js, featuring a green, blue, and white color scheme.

## Features

- Responsive design
- Modern gradient backgrounds with green and blue tones
- Article cards with hover effects
- Navigation menu
- Clean, professional layout inspired by news publications

## Installation

1. Install backend dependencies:
```bash
npm install
```

2. Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

## Running the Application

### Development Mode

1. Start the backend server:
```bash
npm start
```

2. In a new terminal, start the React frontend:
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production Mode

1. Build the React app:
```bash
npm run build
```

2. Start the server:
```bash
NODE_ENV=production npm start
```

## Project Structure

```
mirweb/
├── client/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Header.js
│   │   │   ├── Navigation.js
│   │   │   ├── MainArticle.js
│   │   │   └── ArticleCard.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── server.js              # Express backend
├── package.json
└── README.md
```

## Color Scheme

- Primary Green: #4ade80 (for accents and highlights)
- Dark Green: #1a4d2e, #0d2818 (for backgrounds)
- Blue: #3b82f6, #2563eb (for buttons and interactive elements)
- White: #ffffff (for text)

## Technologies Used

- **Frontend**: React 18
- **Backend**: Node.js with Express
- **Styling**: CSS3 with gradients and modern effects
- **Features**: Responsive design, hover effects, backdrop filters
