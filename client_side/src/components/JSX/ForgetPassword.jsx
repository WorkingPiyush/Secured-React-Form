import React, { useState } from 'react'
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom'

import '../CSS/ForgetPassword.css'
function ForgetPassword() {
    const [email, setEmail] = useState('');
    const navigate = useNavigate();
    const handleForm = async (e) => {
        e.preventDefault()
        const res = await fetch("http://localhost:3000/forgot-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        })
        const response = await res.json();
        if (response.success) {
            toast.success(response.message);
            navigate('/verifyOtp', {
                state: { email }
            })
        }

        if (response.success === false) {
            toast.error(response.message);
        }
    }
    return (
        <div>
            <form className="forgetForm" onSubmit={(e) => handleForm(e)}>
                <span className="input-span">
                    <label htmlFor="email" className="label">Email</label>
                    <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></span>
                <input className="submit" type="submit" value="Send Otp" />
                <span className="span">Want go back to Home ? <Link to="/">Home</Link></span>
            </form>
        </div>
    )
}


export default ForgetPassword
