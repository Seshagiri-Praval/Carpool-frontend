import { useState } from "react"
import { type ILoginType } from "../Types/User";
import axios from "axios";
import { useNavigate, Route } from "react-router-dom";

export default function Login() {
    const [loginData, setLoginData] = useState<ILoginType>(initalData);
    // const navigate = useNavigate();

    function initalData() {
        return {
            email: "",
            password: ""
        }
    }
    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setLoginData({
            ...loginData,
            [event.target.name]: event.target.value
        })
    }

    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            axios.post("https://localhost:7050/login", loginData)
                .then(res => console.log(res.data))
                .catch(err => console.log(err))
        }
        catch (error) {
            console.log(error)
            // navigate("/login")
        }
    }

    return (
        <div className="login-container">
            <form onSubmit={(event) => handleFormSubmit(event)}>
                <div className="form-group">
                    <label htmlFor="email">Enter Email address</label>
                    <input type="email" className="form-control" id="email" placeholder="Enter email" name="email" value={loginData.email} onChange={(event) => handleInputChange(event)} />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Enter Your Password</label>
                    <input type="password" className="form-control" id="password" placeholder="Enter password" name="password" value={loginData.password} onChange={(event) => handleInputChange(event)} />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}