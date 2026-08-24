import "dotenv/config";
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import connectDB from "./config/DB.js";
import userRoutes from "./routes/UserRoute.js";
import taskRoutes from "./routes/TaskRoute.js";



// Initialize express app
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({
    limit: "30mb",
    extended: true
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
    limit: "30mb",
    extended: true
}));



const allowedOrigins = [
    "https://localhost:5173",
    "http://localhost:5173"
];
//middlewares
app.use(cors({
    origin:  function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],

}));



// connect to database
// Define routes
app.use("/api/userRoutes", userRoutes);
app.use("/api/taskRoutes", taskRoutes);
app.get("/", (req, res) => {
    res.send("Welcome to the Todo App API");
});

// Start the server after the database is ready.
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});