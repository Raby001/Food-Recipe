import Recipe from '../models/recipe.model.js';
import multer from 'multer';


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + file.originalname;
    cb(null, uniqueSuffix);
  }
});


const upload = multer({ storage: storage });

export default upload;

export const getRecipes =  async(req, res) => {
    const Recipes = await Recipe.find();
    return res.json(Recipes);
}

export const getRecipe =  async (req, res) => {
    const recipe = await Recipe.findById(req.params.id)
    return res.json(recipe);
}

export const addRecipe = async (req, res) => {
    console.log(req.user);

    const { title, ingredients, instructions, time } = req.body;

    if (!title || !ingredients || !instructions) {
        return res.json({ message: "Required field can't be empty" });
    }

    const newRecipe = await Recipe.create({
        title,
        ingredients,
        instructions,
        time,
        coverImage: req.file ? req.file.filename : null , // store uploaded filename
        createdBy: req.user.id
    });

    return res.json(newRecipe);
};

export const updateRecipe = async (req, res) => {
    const {title,ingredients,instructions,time}=req.body 
    let recipe=await Recipe.findById(req.params.id)

    try{
        if(recipe){
            let coverImage=req.file?.filename ? req.file?.filename : recipe.coverImage
            await Recipe.findByIdAndUpdate(req.params.id,{...req.body,coverImage},{new:true})
            res.json({title,ingredients,instructions,time})
        }
    }
    catch(err){
        return res.status(404).json({message:err})
    }
};


export const deleteRecipe =  (req, res) => {
    res.json({message: "getRecipe"});
}