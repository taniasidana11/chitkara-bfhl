# chitkara-bfhl

Chitkara Full Stack Engineering Challenge — Complete Solution

## Quick Start

```bash
# 1. Clone / open the project
cd chitkara-bfhl

# 2. Install & start backend
cd backend
npm install
npm run dev          # runs on http://localhost:3001

# 3. Install & start frontend (new terminal)
cd ../frontend
npm install
npm run dev          # runs on http://localhost:5173
```

## Project Structure

```
chitkara-bfhl/
├── backend/
│   ├── index.js                       # Entry point — Express server
│   ├── package.json
│   └── src/
│       ├── config/constants.js        # Identity fields (update before submit)
│       ├── controllers/bfhlController.js
│       ├── services/hierarchyService.js
│       ├── validators/inputValidator.js
│       ├── utils/
│       │   ├── graphUtils.js          # Graph builder, components, root finder
│       │   ├── cycleDetector.js       # Three-colour DFS
│       │   ├── treeBuilder.js         # Recursive tree object builder
│       │   └── depthCalculator.js     # BFS depth calculator
│       └── middleware/
│           ├── errorHandler.js
│           └── requestLogger.js
├── frontend/
│   ├── index.html
│   ├── .env.example
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── services/api.js
│       └── components/
│           ├── InputPanel.jsx
│           ├── ResponseViewer.jsx
│           ├── HierarchyCard.jsx
│           ├── TreeView.jsx
│           └── SummaryCard.jsx
└── BFHL_Postman_Collection.json       # 36 test cases
```

## API Endpoint

```
POST /bfhl
Content-Type: application/json
Body: { "data": ["A->B", "A->C", "B->D"] }
```

## Configuration

Edit `backend/src/config/constants.js` with your credentials before deployment.
Edit `frontend/.env` (copy from `.env.example`) with your hosted backend URL.
