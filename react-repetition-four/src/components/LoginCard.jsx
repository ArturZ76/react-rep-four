import { useState } from "react";

export const LoginCard = () => {
  const [isLogIn, setIsLogIn] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    setIsLogIn(!isLogIn);
  };

  const handleChange = (event) => {
    setMessage(event.target.value);
  };

  return (
    <>
      <button onClick={handleLogin}>{isLogIn ? "Logout" : "login"}</button>
      <div>
        <input
          type="text"
          placeholder="type something"
          valye={message}
          onChange={handleChange}
        />
        <p>{message}</p>
      </div>
    </>
  );
};
