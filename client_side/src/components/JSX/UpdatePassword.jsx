import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function UpdatePassword() {
    const [updatepassword, setUpdatepassword] = useState('')
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email;
    const handleChange = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:3000/passwordUpdate", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ updatepassword, email }),
        })
        const response = await res.json();
        if (response.success) {
            toast.success(response.message);
            setTimeout(() => {
                navigate('/')
            }, 1000);
        }

        if (response.success === false) {
            toast.error(response.message);
        }
    }

    return (
        <div>
            <form className="forgetForm" onSubmit={(e) => { handleChange(e) }} >
                <span className="input-span">
                    <label htmlFor="password" className="label">New Password</label>
                    <input type="password" name="password" value={updatepassword} onChange={(e) => { setUpdatepassword(e.target.value) }} id="password" required /></span>
                <input className="submit" type="submit" value="Update Password" />
            </form>
        </div>
    )
}

export default UpdatePassword
