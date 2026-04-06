import React, { useState } from "react"
import { type IUserDetails } from "../Types/User"
import axios from "axios"
import { createBrowserRouter, Route, Router } from "react-router-dom"


function requiredSymbol() {
    return (
        <span className="text-danger">*</span>
    )
}

function intialData() {
    let details = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        mobile_number: "",
        address: ""
    }
    return details;
}
export function Signup() {
    const [userDetails, setUserDetails] = useState<IUserDetails>(intialData)

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        setUserDetails({
            ...userDetails,
            [e.target.name]: e.target.value
        })
    }
    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(event.target, userDetails);

        try {
           axios.post("https://localhost:7050/register",userDetails).then(res=>console.log(res.data))
           setUserDetails(intialData);
        }
        catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="signup-container">
            <form onSubmit={(event) => handleFormSubmit(event)}>
                <div className="form-group">
                    <label htmlFor="firstName">FirstName{requiredSymbol()}</label>
                    <input type="text" className="form-control firstName" id="firstName" name="firstName" onChange={(event) => handleInputChange(event)} value={userDetails.firstName} />
                </div>
                <div className="form-group">
                    <label htmlFor="lastName">LastName{requiredSymbol()}</label>
                    <input type="text" className="form-control lastName" id="lastName" name="lastName" onChange={(event) => handleInputChange(event)} value={userDetails.lastName} />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email{requiredSymbol()}</label>
                    <input type="email" className="form-control email" id="email" name="email" onChange={(event) => handleInputChange(event)} value={userDetails.email} />
                </div>
                <div className="form-group">
                    <label htmlFor="mobile_number">Mobile Number{requiredSymbol()}</label>
                    <input type="number" className="form-control mobile_number" id="mobile_number" name="mobile_number" onChange={(event) => handleInputChange(event)} value={userDetails.mobile_number} />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password{requiredSymbol()}</label>
                    <input type="password" className="form-control password" id="password" name="password" onChange={(event) => handleInputChange(event)} value={userDetails.password} />
                </div>
                <div className="form-group">
                    <label htmlFor="address">Address{requiredSymbol()}</label>
                    <input type="text" className="form-control address" id="address" name="address" onChange={(event) => handleInputChange(event)} value={userDetails.address} />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}