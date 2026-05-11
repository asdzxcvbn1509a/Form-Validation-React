import React, { useState } from "react";
import "./FormComponent.css";

const FormComponent = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errorUserName, setErrorUsername] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [errorConfirmPassword, setErrorConfirmPassword] = useState("");

  const [userNameColor, setUserNameColor] = useState("");
  const [emailColor, setEmailColor] = useState("");
  const [passwordColor, setPasswordColor] = useState("");
  const [confirmPasswordColor, setConfirmPasswordColor] = useState("");

  const validateForm = (e) => {
    e.preventDefault();
    if (userName.length > 8) {
      setErrorUsername("");
      setUserNameColor("green");
    } else {
      setErrorUsername("Username must be more than 8 characters.");
      setUserNameColor("red");
    }

    if (email.includes("@") && email.includes(".")) {
      setErrorEmail("");
      setEmailColor("green");
    } else {
      setErrorEmail("Invalid email format.");
      setEmailColor("red");
    }

    if (password.length > 8) {
      setErrorPassword("");
      setPasswordColor("green");
    } else {
      setErrorPassword("Password must be more than 8 characters.");
      setPasswordColor("red");
    }

    if (confirmPassword === "") {
      setErrorConfirmPassword("Cannot be empty.");
      setConfirmPasswordColor("red");
    } else if (confirmPassword.length < 8) {
      setErrorConfirmPassword(
        "Confirm password must be more than 8 characters.",
      );
      setConfirmPasswordColor("red");
    } else if (confirmPassword != password) {
      setErrorConfirmPassword("Confirm passwords must match.");
      setConfirmPasswordColor("red");
    } else {
      setErrorConfirmPassword("");
      setConfirmPasswordColor("green");
    }
  };

  return (
    <div className="container">
      <form className="form" onSubmit={validateForm}>
        <h2>Register Form</h2>
        <div className="form-control">
          <label>Username</label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            style={{ borderColor: userNameColor }}
          />
          <small>{errorUserName}</small>
        </div>
        <div className="form-control">
          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ borderColor: emailColor }}
          />
          <small>{errorEmail}</small>
        </div>
        <div className="form-control">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ borderColor: passwordColor }}
          />
          <small>{errorPassword}</small>
        </div>
        <div className="form-control">
          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={{ borderColor: confirmPasswordColor }}
          />
          <small>{errorConfirmPassword}</small>
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default FormComponent;
