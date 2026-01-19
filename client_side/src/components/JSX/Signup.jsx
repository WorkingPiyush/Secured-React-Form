import { Link } from 'react-router-dom'
import '../CSS/Signup.css';
import { toast } from 'react-toastify';
import { useState } from 'react';
import { RxEyeOpen } from "react-icons/rx";
import { GoEyeClosed } from "react-icons/go";
function Signup() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        const userData = {
            firstName,
            lastName,
            email,
            password
        }
        if (password.length < 8) {
            return toast.error("Invalid password");
        }
        const res = await fetch("http://localhost:3000/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData),
        })
        const response = await res.json();
        if (response.success) {
            toast.success(response.message);
        }
        if (response.success === false) {
            toast.error(response.message);
        }
        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
    }
    return (
        <div>
            <form className="form" onSubmit={(e) => handleSubmit(e)} >
                <p className="title">Register </p>
                <p className="message">Signup now and get full access to our app. </p>
                <div className="flex">
                    <label>
                        <input className="input" type="text" placeholder="" required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                        <span>First name</span>
                    </label>

                    <label>
                        <input className="input" type="text" placeholder="" required value={lastName} onChange={(e) => setLastName(e.target.value)} />
                        <span>Last name</span>
                    </label>
                </div>

                <label>
                    <input className="input" type="email" placeholder="" required value={email} onChange={(e) => setEmail(e.target.value)} />
                    <span>Email</span>
                </label>

                <label className='pswrd'>
                    <input className="input" type={showPassword ? "text" : "password"} placeholder="" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    <span>Password</span>
                    <button type='button' className="eye-btn" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <RxEyeOpen size={20} /> : <GoEyeClosed size={20} />}</button>
                </label>
                <button className="submit">Submit</button>
                <p className="signin">Already have an acount ? <Link to="/login">Login</Link> </p>
            </form>
        </div>
    )
}

export default Signup
