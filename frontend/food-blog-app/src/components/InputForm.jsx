import React, {useState} from 'react'
import axios from 'axios'

export default function InputForm({setIsOpen}) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState("")

    const handleOnSubmit = async (e) => {
        e.preventDefault();
        let endpoint = (isSignUp) ? "signUp" : "logIn"
        await axios.post(`http://localhost:5000/${endpoint}`, {email, password})
        .then((res) => {
            localStorage.setItem("Token", res.data.token)
            localStorage.setItem("User",JSON.stringify(res.data.user))
            setIsOpen(false)
        })
        .catch(data => setError(data.response?.data?.error))
    }

  return (
    <form action="" className="form" onSubmit = {handleOnSubmit}>
        <div className="form-control">
            <label htmlFor="">Email</label>
            <input type="email" className='input' onChange = {(e) => setEmail(e.target.value)}  required />
        </div>

        <div className="form-control">
            <label htmlFor="">Password</label>
            <input type="password" className='input' onChange = {(e) => setPassword(e.target.value)} required />
        </div>
        <button type='submit'>{(isSignUp) ? "SignUp": "LogIn"}</button> <br />
        {(error!="") && <h6 className='error'>{error}</h6>}
        <br /> <p onClick = {() => setIsSignUp(pre => !pre)}> {(isSignUp)? "Already have account" : "Create new Account"}</p>

    </form>
  )
}
