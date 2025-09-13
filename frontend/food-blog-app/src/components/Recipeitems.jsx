import React from 'react'
import { Link, useLoaderData } from 'react-router-dom';
import NoImage from '../assets/NoImage.png'
import {BsStopwatch} from "react-icons/bs"
import { MdFavorite } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

export default function Recipeitems() {
    const allRecipes = useLoaderData()
    let path = window.location.pathname === "/myRecipe" ?true: false
    console.log(allRecipes);
    return (
        <>
            <div className='card-container'>
                {
                    allRecipes?.map((item, idex) => {
                        return(
                            <div key = {idex} className='card'>
                                <img src={item.coverImage ? `http://localhost:5000/uploads/${item.coverImage}` : NoImage} width="120px" height="auto" />
                                <div className="card-body">
                                    <div className="title">{item.title}</div>
                                    <div className="icons">
                                        <div className="timer"><BsStopwatch />30mn</div>
                                        {(!path)? <MdFavorite />:
                                            <div className="action">
                                                
                                                <Link to = {`/EditRecipe/${item._id}`} className = "editIcon"><FaEdit /></Link>
                                                <MdDelete  className = "deleteIcon"/>                                            
                                            </div>
                                        }
                                    </div>
                                </div>
                                
                            </div>
                        )
                    })
                }
            </div>
        </>
  )
}
