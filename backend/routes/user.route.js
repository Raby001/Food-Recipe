import express from 'express'
import { getUser, userLogIn, userSignUp } from "../controller/user.controller.js"

const router = express.Router();

router.post("/signUp", userSignUp)
router.post("/logIn", userLogIn)
router.get("/user/:id", getUser)

export default router;