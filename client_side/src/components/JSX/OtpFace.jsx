import React, { useEffect, useRef, useState } from 'react'
import '../CSS/OtpFace.css';
import { toast } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';

function OtpFace({ inputlength = 4 }) {
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email;
    if (!email) {
        navigate('/forgot-password')
    }
    const [otpField, setOtpField] = useState(new Array(inputlength).fill(""));
    const inputRef = useRef([]);
    const handleInput = (e, index) => {
        const keyUsed = e.key;

        const copyOtpField = [...otpField];
        copyOtpField[index] = keyUsed;
        if (keyUsed === "Backspace") {
            copyOtpField[index] = ""
            setOtpField(copyOtpField);
            if (index > 0) inputRef.current[index - 1].focus();
            return
        }
        if (isNaN(keyUsed)) return;

        if (index + 1 < otpField.length) inputRef.current[index + 1].focus();
        setOtpField(copyOtpField);

    }
    useEffect(() => {
        inputRef.current["0"].focus();
    }, [])
    const otpVerification = async () => {
        const verifyOtp = otpField.join('');
        const res = await fetch("http://localhost:3000/verifyOtp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ verifyOtp, email }),
        })
        const response = await res.json();
        if (response.success) {
            toast.success(response.message);
            setTimeout(() => {
                navigate('/updatePassword', {
                    state: { email }
                })
            }, 1000);
        }

        if (response.success === false) {
            toast.error(response.message);
        }
    }
    return (
        <div className='otpFace'>
            <form>
                {otpField.map((value, index) => {
                    return (
                        <input key={index} type="text" ref={(currentInput) => { inputRef.current[index] = currentInput }} value={value} onKeyDown={(e) => handleInput(e, index)} />
                    );
                })}
            </form>
            <button onClick={otpVerification}>Verify Otp</button>
        </div >
    )
}

export default OtpFace
