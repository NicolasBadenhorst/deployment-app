import { useFormik } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

//Allows users to create an account
function CreateAccount() {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { setUser } = useContext(AppContext);

    //Validates all entries to ensure they are in proper format
    const validate = values => {
        const errors = {};

        if (!values.name) {
            errors.name = "Required";
        } else if (values.name.length > 15) {
            errors.name = "Name cannot exceed 15 characters!";
        }

        if (!values.username) {
            errors.username = "Required";
        } else if (values.username.length > 15) {
            errors.username = "Name cannot exceed 15 characters!";
        } else if (!/^[a-zA-Z0-9_]+$/.test(values.username)) {
            errors.username = "Only letters, numbers and underscores allowed";
        }

        if (!values.email) {
            errors.email = "Required";
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)){
            errors.email = "Invalid email address";
        }

        if (!values.password) {
            errors.password = "Required";
        } else if (values.password.length < 8) {
            errors.password = "Password must be at least 8 characters!";
        } else if (!/[A-Z]/.test(values.password)) {
            errors.password = "Password must contain at least one capital!";
        } else if (!/[0-9]/.test(values.password)) {
            errors.password = "Password must contain at least one number!";
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(values.password)) {
            errors.password = "Password must contain at least one special character!";
        }

        return errors;
    }

    //Handles form state, validation, and submission by storing input values
    const formik = useFormik({
        initialValues: {
            name: "",
            username: "",
            email: "",
            password: ""
        },
        validate,
        onSubmit: values => {
            
            setUser({
                name: values.name,
                username: values.username,
                email: values.email,
            });
            
            alert("Account Created!");

            navigate("/login");
        }
    });

    //Displays user create account page
    return (
        <div>
            <h1>Create an Account</h1>
             <form className="form-register" onSubmit={formik.handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input id="name" name="name" type="text"
                    onChange={formik.handleChange}
                    value={formik.values.name}
                />
                {formik.errors.name ? <div>{formik.errors.name}</div> : null}

                <label htmlFor="username">Username:</label>
                <input id="username" name="username" type="text"
                    onChange={formik.handleChange}
                    value={formik.values.username}
                />
                {formik.errors.username ? <div>{formik.errors.username}</div> : null}

                <label htmlFor="email">Email:</label>
                <input id="email" name="email" type="email"
                    onChange={formik.handleChange}
                    value={formik.values.email}
                />
                {formik.errors.email ? <div>{formik.errors.email}</div> : null}

                <label htmlFor="password">Password:</label>
                <input id="password" name="password"
                    type={showPassword ? "text" : "password"}
                    onChange={formik.handleChange} 
                    value={formik.values.password}
                />
                {formik.errors.password ? <div>{formik.errors.password}</div> : null}

                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? "Hide Passwords" : "Show Passwords"}
                </button>
                <button type="submit">Create Account</button>
            </form>
        </div>
    )

}

export default CreateAccount;