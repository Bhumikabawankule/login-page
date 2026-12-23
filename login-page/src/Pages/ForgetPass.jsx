
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForgetPass.css";

function Forgetpassword() {

    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Password reset request submitted!");

        navigate("/reset-password");
    };

    return (
        <div className="forgetpasbody">

            <div className="forgetcard">

                <h1>FORGET PASSWORD</h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button className="button" type="submit"><a href="/ResetPass">
                        Reset Your Password</a>
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Forgetpassword;
