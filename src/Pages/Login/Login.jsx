import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();


        setLoading(true);
        setMessage("");


            
    // Example login logic
    // Replace this with your API request later
    /*
        if (email === "test@example.com" && password === "password123") {
            setMessage("Login successful!");
        } else {
            setMessage("Invalid email or password.");
        }
    */


    try {
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        console.log("Logged in user:", userCredential.user);

        setMessage("Login successful!");
    } catch (error) {
        console.error(error);

        switch (error.code) {
            case "auth/user-not-found":
                setMessage("No account found with this email.");
                break;

            case "auth/wrong-password":
                setMessage("Incorrect password.");
                break;

            case "auth/invalid-email":
                setMessage("Invalid email address.");
                break;

            default:
                setMessage("Login failed. Please try again.");
        }
    }

    setLoading(false);
        
    };
    

    return (
        <div className="login-page">
            <div className="login-container">
                <h1 className="login-title">Welcome Back</h1>

                <form onSubmit={handleLogin} className="login-form">
                    <div className="input-group">
                        <label>Email</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
                {message && <p className="login-message">{message}</p>}
            </div>
        </div>
    );
}

export default Login;