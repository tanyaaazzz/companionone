import React, { useState } from "react";

const Login = ({handleLogin}) => {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email,password)
    console.log("email is", email);
    console.log("password is", password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-black">
      <div className="border-2 rounded-xl border-emerald-600 p-8">
        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center justify-center gap-6"
        >
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="outline-none bg-transparent border-2 border-emerald-600 text-white rounded-full py-3 px-5 placeholder:text-gray-400"
            type="email"
            placeholder="Enter E-mail"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="outline-none bg-transparent border-2 border-emerald-600 text-white rounded-full py-3 px-5 placeholder:text-gray-400"
            type="password"
            placeholder="Enter Password"
            required
          />
          <button
            className="mt-7 text-white bg-emerald-600 py-2 px-6 rounded-full hover:bg-emerald-700 transition"
            type="submit"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
