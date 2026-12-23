
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./ResetPass.css";

function ResetPass(){

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        alert("Password reset form submitted!");

        navigate("/");
    };

    return (
        <div className="resetcontainer">
            <div className="resetcard">

                <h1>Reset Password</h1>

                <form onSubmit={handleSubmit}>

                    <label>New Password</label>

                    <input
                        type="password"
                        placeholder="Enter your  new password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <label>Confirm Password</label>

                    <input
                        type="password"
                        placeholder="Re-enter password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="button">
                        Reset Password
                    </button>

                </form>

            </div>
        </div>
    );
}

export default ResetPass;

