import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

//  MAO NI ANG BODY NI Middleware JSON body parsing & CORS
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"], // Vite dev server
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);


interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  availability: string;
}

const books: Book[] = [
  {
    id: 1,
    title: "Clean Code",
    author: "Melisa antoque",
    genre: "Technical",
    availability: "Available",
  },
   {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Technical",
    availability: "Available",
  },
   {
    id: 3,
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Technical",
    availability: "Available",
  },
   {
    id: 4,
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Technical",
    availability: "Available",
  },
  {
    id: 5,
    title: "Database System Concepts",
    author: "Abraham Silberschatz et al.",
    genre: "Textbook",
    availability: "Borrowed",
  },
  {
    id: 6,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    availability: "Available",
  },
   {
    id: 7,
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Technical",
    availability: "Available",
  },
  {
    id: 8,
    title: "Computer Networking: A Top-Down Approach",
    author: "James Kurose and Keith Ross",
    genre: "Reference",
    availability: "Available",
    
  },
];

//mao ni pang JSON responses
function sendSuccess<T>(res: Response, data: T, statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    data,
  });
}

function sendError(res: Response, message: string, statusCode = 400) {
  return res.status(statusCode).json({
    success: false,
    error: message,
  });
}

// mao ni return all book records as a JSON array
app.get("/api/book", (_req: Request, res: Response) => {
  return res.status(200).json(books);
});

//  working if your frontend calls the plural route
app.get("/api/books", (_req: Request, res: Response) => {
  return res.status(200).json(books);
});

// return one book by id; return 404 when not found
app.get("/api/book/:id", (req: Request, res: Response) => {
  const bookId = Number(req.params.id);

  if (!Number.isInteger(bookId) || bookId <= 0) {
    return sendError(res, "Invalid book ID. Please provide a positive integer.", 400);
  }

  const book = books.find((item) => item.id === bookId);

  if (!book) {
    return sendError(res, `Book with id ${bookId} not found.`, 404);
  }

  return res.status(200).json(book);
});

//  Fallback 404 for unknown routes
app.use((_req: Request, res: Response) => {
  return sendError(res, "Endpoint not found.", 404);
});

//  Global error handler for malformed JSON or unexpected errors
app.use((err: Error, _req: Request, res: Response, _next: express.NextFunction) => {
  console.error(err);
  return sendError(res, "Internal server error.", 500);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});