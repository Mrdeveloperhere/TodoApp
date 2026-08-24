import express from "express";
import { UpdateUser, LoginUser,registerUser } from "../controllers/UserController.js";


const userRoutes = express.Router();

userRoutes.post('/register', registerUser);
userRoutes.post('/login', LoginUser);
userRoutes.put('/update', UpdateUser);

export default userRoutes;