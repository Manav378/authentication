import React, { useContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { assets } from "../assets/assetes";
import { useNavigate } from "react-router-dom";
import { Appcontent } from "../context/Appcontexr.jsx";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [state, setstate] = useState("sign-up");
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();
  const { backendUrl, setisLoggedin, getUserData } = useContext(Appcontent);

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      axios.defaults.withCredentials = true;

      if (state === "sign-up") {
        const { data } = await axios.post(backendUrl + "/api/auth/register", {
          name,
          email,
          password,
        });

        if (data.success) {
          setisLoggedin(true);
          getUserData();

          navigate("/");
        } else {
          toast.error(error.response?.data?.message || "Something went wrong");
          toast.error(message);
        }
      } else {
        try {
          const { data } = await axios.post(`${backendUrl}/api/auth/login`, {
            email,
            password,
          });
          if (data.success) {
            setisLoggedin(true);
            getUserData();

            navigate("/");
          } else {
            toast.error(
              error.response?.data?.message || "Something went wrong"
            );
          }
        } catch (error) {
          const message =
            error.response?.data?.message || "Something went wrong";
          toast.error(message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };
  return (
    <div
      className=" flex items-center justify-center min-h-screen
     px-6 sm:px-0 bg-linear-to-br from-blue-200 to-purple-400"
    >
      <img
        src={assets.logo}
        onClick={() => navigate("/")}
        className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
        alt=""
      />
      <div className="bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm">
        <h2 className="text-3xl font-semibold text-white text-center mb-3">
          {state === "sign-up" ? "Crreate  acount " : "Login"}
        </h2>
        <p className="text-center text-sm mb-6">
          {state === "sign-up"
            ? "Crreate your acount "
            : "Login to your account"}
        </p>

        <form onSubmit={onSubmitHandler}>
          {state === "sign-up" && (
            <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5c]">
              <img src={assets.person_icon} alt="" />
              <input
                onChange={(e) => setname(e.target.value)}
                value={name}
                className="bg-transparent text-white outline-none"
                type="text"
                placeholder="Full name"
                required
              />
            </div>
          )}

          <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5c]">
            <img src={assets.mail_icon} alt="" />
            <input
              onChange={(e) => setemail(e.target.value)}
              value={email}
              className="bg-transparent text-white outline-none"
              type="email"
              placeholder="Email-id"
              required
            />
          </div>

          <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5c]">
            <img src={assets.lock_icon} alt="" />
            <input
              onChange={(e) => setpassword(e.target.value)}
              value={password}
              className="bg-transparent text-white outline-none"
              type="password"
              placeholder="Password"
              required
            />
          </div>

          <p
            onClick={() => navigate("/reset-password")}
            className="mb-4 text-indigo-500 cursor-pointer"
          >
            Forget Passowrd?
          </p>

          <button className="w-full py-2.5 rounded-full bg-linear-to-r from-indigo-500 to-indigo-900 text-white font-medium">
            {state}
          </button>
        </form>

        {state === "sign-up" ? (
          <p className="text-gray-400 text-center text-xs mt-4">
            {" "}
            Alerady have an acoount?{" "}
            <span
              onClick={() => setstate("login")}
              className="text-blue-400 cursor-pointer underline"
            >
              Login here
            </span>
          </p>
        ) : (
          <p className="text-gray-400 text-center text-xs mt-4">
            {" "}
            Don't have an acoount?{" "}
            <span
              onClick={() => setstate("sign-up")}
              className="text-blue-400 cursor-pointer underline"
            >
              Sign-up here
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
