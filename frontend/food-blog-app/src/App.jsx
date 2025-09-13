import React from 'react'
import './App.css'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Home from './pages/Home'
import MainNavigation from './components/MainNavigation'
import axios from 'axios'
import AddFoodRecipe from './pages/AddFoodRecipe'
import EditRecipe from './pages/editRecipe'



const getAllRecipist = async() => {
  let allRecipes = []
  await axios.get("http://localhost:5000/recipe")
  .then(res => {
    allRecipes = res.data
  })
  return allRecipes;
}

const getMyRecipes = async () => {
    const user = JSON.parse(localStorage.getItem("User")); // declare first
    if (!user) return []; // handle case when user is not logged in

    const allRecipes = await getAllRecipist(); // fetch all recipes
    return allRecipes.filter(item => item.createdBy === user._id);
};


const router = createBrowserRouter([
  {path: "/", element: <MainNavigation/>,children:[
    {path: "/", element:<Home/>, loader:getAllRecipist},
    {path: "/myRecipe", element: <Home/>, loader: getMyRecipes},
    {path: "/favRecipe", element: <Home/>},
    {path: "/addRecipe", element: <AddFoodRecipe/>},
    {path: "/EditRecipe/:id", element: <EditRecipe/>},


  ]}
])


export default function App() {
  return (
    <>
      <RouterProvider router = {router}></RouterProvider>
    </>
  )
}
