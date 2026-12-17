# Library Book Catalog

A full-stack Library Book Catalog application with a Vite + React + TypeScript frontend (`book`) and an Express + TypeScript REST API (`server`).

## Project Structure

```text
LIBRARY BOOK CATALOG/
├── book/                 # Frontend (Vite + React + TypeScript)
│   ├── src/
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   └── package.json
└── server/               # Backend (Express + TypeScript)
    ├── src/
    │   └── server.ts
    └── package.json

    # Based URL

    Backend API Base URL: http://localhost:3000

    Frontend Dev Server URL: http://localhost:5173

SERVER COMMAND:

cd server
npm install
npm install cors
npm install -D @types/cors

BOOK COMMAND:
cd book
npm install

cd "LIBRARY BOOK CATALOG/server"
npm run dev

cd "LIBRARY BOOK CATALOG/book"
npm run dev



Testing in Postman
Ensure the backend server is running at http://localhost:3000.

Send a GET request to http://localhost:3000/api/book to verify the full book list (200 OK).

Send a GET request to http://localhost:3000/api/book/1 to fetch a single book (200 OK).

Send a GET request to http://localhost:3000/api/book/999 to verify missing record handling (404 Not Found).


