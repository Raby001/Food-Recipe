import express from "express"
import dotenv from "dotenv"
import recipes from "./routes/recipe.route.js"
import connectDB from './config/connectionDB.config.js'
import cors from 'cors'
import user from "./routes/user.route.js"
import path from 'path'

dotenv.config()

const app = express();
const PORT = process.env.PORT || 5001;
connectDB();
app.use(express.json())
app.use(cors())
// Serve static files from uploads folder
app.use('/uploads', express.static(path.join('.', 'uploads')));

app.use("/", user)
app.use("/recipe", recipes)

app.listen(PORT, () => {
    console.log(`App is run on PORT: ${PORT}`);
})
