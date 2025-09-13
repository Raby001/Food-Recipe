import React, { useState } from 'react'
import foodRecipe from '../assets/image1.png'
import Recipeitems from '../components/Recipeitems'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal'
import InputForm from '../components/inputForm'

export default function Home() {

    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)

    const addRecipe = () => {
        let token = localStorage.getItem("Token")
        if(token){
            navigate("/addRecipe")
        }else{
            setIsOpen(true)
        }
        
    }

    return (
        <>
            <section className = "home">
                <div className = "left">
                    <h1>Food Recipe</h1>
                    <h5>Food is more than just sustenance; it is an experience that brings people together and reflects culture and creativity. From the sizzling aroma of street food stalls to the elegant presentation of fine dining, every meal tells a story. Ingredients, both simple and exotic, combine to create flavors that delight the senses.</h5>
                    <button onClick = {addRecipe}>Share your recipe</button>
                </div>
                <div className = "right">
                    <img src = {foodRecipe} width = "500px" height = "auto"></img>
                </div>
            </section>
            <div className = "bg">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#d4f6e8" fillOpacity="1" d="M0,32L8.9,69.3C17.8,107,36,181,53,218.7C71.1,256,89,256,107,261.3C124.4,267,142,277,160,266.7C177.8,256,196,224,213,229.3C231.1,235,249,277,267,250.7C284.4,224,302,128,320,101.3C337.8,75,356,117,373,160C391.1,203,409,245,427,245.3C444.4,245,462,203,480,181.3C497.8,160,516,160,533,160C551.1,160,569,160,587,160C604.4,160,622,160,640,154.7C657.8,149,676,139,693,160C711.1,181,729,235,747,229.3C764.4,224,782,160,800,160C817.8,160,836,224,853,256C871.1,288,889,288,907,288C924.4,288,942,288,960,250.7C977.8,213,996,139,1013,128C1031.1,117,1049,171,1067,208C1084.4,245,1102,267,1120,277.3C1137.8,288,1156,288,1173,250.7C1191.1,213,1209,139,1227,90.7C1244.4,43,1262,21,1280,21.3C1297.8,21,1316,43,1333,64C1351.1,85,1369,107,1387,138.7C1404.4,171,1422,213,1431,234.7L1440,256L1440,320L1431.1,320C1422.2,320,1404,320,1387,320C1368.9,320,1351,320,1333,320C1315.6,320,1298,320,1280,320C1262.2,320,1244,320,1227,320C1208.9,320,1191,320,1173,320C1155.6,320,1138,320,1120,320C1102.2,320,1084,320,1067,320C1048.9,320,1031,320,1013,320C995.6,320,978,320,960,320C942.2,320,924,320,907,320C888.9,320,871,320,853,320C835.6,320,818,320,800,320C782.2,320,764,320,747,320C728.9,320,711,320,693,320C675.6,320,658,320,640,320C622.2,320,604,320,587,320C568.9,320,551,320,533,320C515.6,320,498,320,480,320C462.2,320,444,320,427,320C408.9,320,391,320,373,320C355.6,320,338,320,320,320C302.2,320,284,320,267,320C248.9,320,231,320,213,320C195.6,320,178,320,160,320C142.2,320,124,320,107,320C88.9,320,71,320,53,320C35.6,320,18,320,9,320L0,320Z"></path></svg>
            </div>
            {(isOpen) && <Modal onClose = {() => setIsOpen(false)}><InputForm setIsOpen={() => setIsOpen(false)} /></Modal>}    
            <div className = "recipe">
                <Recipeitems/>
            </div>
        </>
  )
}
