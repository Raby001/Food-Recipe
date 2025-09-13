import React, { useEffect, useState } from 'react';
import Modal from './Modal';
import InputForm from './inputForm';
import { NavLink } from 'react-router-dom';
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  let token = localStorage.getItem("Token")
  const [isLogin, setIsLogin] = useState(token ? false:true)
  let user = JSON.parse(localStorage.getItem("User"))
  useEffect(() => {
    setIsLogin(token ? false : true)
  },[token] )

  const checkLogIn = () => {
    if(token){
      localStorage.removeItem('Token')
      localStorage.removeItem("User")
      setIsLogin(true)
    }else{
      setIsOpen(true);      
    }

  }
  return (
    <>
      <header>
          <h2>Food Blog</h2>
          <ul>
              <li><NavLink to = "/">Home</NavLink></li>
              <li onClick={()=>isLogin && setIsOpen(true)}><NavLink to={ !isLogin ? "/myRecipe" : "/"}>My Recipe</NavLink></li>
              <li onClick={()=>isLogin && setIsOpen(true)}><NavLink to={ !isLogin ? "/favRecipe" : "/"}>Favourites</NavLink></li>
              <li onClick={checkLogIn}><p className='login'>{ (isLogin)? "Login": "Logout" }{user?.email ? `(${user?.email})` : ""}</p></li>
          </ul>
      </header>
      {(isOpen) && <Modal onClose = {() => setIsOpen(false)}><InputForm setIsOpen={() => setIsOpen(false)} /></Modal>}    
          
    </>

  )
}
