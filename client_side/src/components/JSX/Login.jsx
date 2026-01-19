import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom'
import { RxEyeOpen } from "react-icons/rx";
import { GoEyeClosed } from "react-icons/go";
import '../CSS/Login.css'

function Login() {
    const [email, setEmail] = useState('');
    const [passwrd, setpasswrd] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const handleForm = async (e) => {
        e.preventDefault()
        const data = { email, passwrd }
        const res = await fetch("http://localhost:3000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        })
        const response = await res.json();
        if (response.success) {
            toast.success(response.message);
        }
        if (response.success === false) {
            toast.error(response.message);
        }
        setEmail("")
        setpasswrd("")
    }

    return (
        <div>
            <form className="loginForm" onSubmit={(e) => handleForm(e)}>
                <span className="input-span">
                    <label htmlFor="email" className="label">Email</label>
                    <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></span>
                <span className="input-span">
                    <label htmlFor="password" className="label">Password</label>
                    <input type={showPassword ? "text" : "password"} name="password" id="password" value={passwrd} onChange={(e) => setpasswrd(e.target.value)} required />
                    <button type='button' className="eye-btn" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <RxEyeOpen size={20} /> : <GoEyeClosed size={20} />}</button>
                </span>
                <span className="span"><Link to="/forgot-password">Forgot password?</Link></span>
                <input className="submit" type="submit" value="Log in" />
                <span className="span">Don't have an account? <Link to="/signup">Sign up</Link></span>
            </form>


        </div>
    )
}

export default Login
