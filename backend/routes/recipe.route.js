import express from "express"
import upload, { getRecipes, getRecipe, addRecipe, deleteRecipe, updateRecipe} from '../controller/recipe.controller.js'
import verifyToken from "../middleware/auth.middleware.js";
const router = express.Router();

// Get all the recipes
router.get("/",getRecipes)

// Get a recipes by id
router.get("/:id", getRecipe)

// add recipe
router.post("/", upload.single('file'), verifyToken, addRecipe)

// Edit recipe
router.put("/:id",  upload.single('file'), updateRecipe)

// delete recipe
router.delete("/:id", deleteRecipe)



export default router;