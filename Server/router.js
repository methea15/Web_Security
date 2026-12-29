import express from "express";
import { createHistories, deleteHistories, getHistories, updateHistories } from "./controller/history.js";
import { checking, deleteUser, getUser, logIn, logOut, signUp, updateUser, verifyToken } from "./controller/user.js";
import { checkingUrl } from "./controller/url.js";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";

const router = express.Router();
const limiter = rateLimit({
    windowMs: 24 * 60  * 60 * 1000,
    limit: 10,
    keyGenerator: (req) => {
        const token = req.cookies.token;
        let userId = "anonymous";
        if (token) {
            try {
               const decoded = jwt.verify(token, process.env.JWT_SECRET);
                userId = decoded.userId; 
            } catch (error) {
                console.log('Rate limiter: Invalid token detected');
            }
        }
        return `${req.ip}-${userId}`;
    },
    standardHeaders: true,
    legacyHeaders: false,
    message: "Too many request from this user and IP. Please try again tomorrow!"
});
//histories
router.get("/histories", verifyToken, getHistories);
router.post("/histories", limiter, createHistories);
router.put("/histories/:id",limiter, updateHistories);
router.delete("/histories/:id",limiter, deleteHistories);
router.post("/url", limiter, checkingUrl);//url

//user
router.post("/signup", signUp);
router.post("/login", logIn);
router.post("/logout", logOut);
router.get("/checking", verifyToken, checking);
router.get("/user", getUser);
router.put("/user/:id", verifyToken, updateUser);
router.delete("/user/:id", verifyToken, deleteUser);


export default router;