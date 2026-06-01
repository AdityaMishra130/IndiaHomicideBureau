import React from "react";
import logo from './assets/IndiaHomicideLogo.png';

function Login() {

  return (
    <div className="bg-black flex justify-center items-center h-screen">

      <div className="flex flex-row items-center gap-10">

        <img 
          className="w-180 p-5"
          src={logo}
          alt="India Homicide Bureau Logo"
        />

        <div className="bg-zinc-900 text-white p-15 rounded-xl shadow-[0_0_20px_red]">

          <h1 className="text-4xl text-center font-bold text-red-500 mb-2">
            India Homicide Bureau
          </h1>

          <p className="text-center text-gray-400 mb-6">
            Trusted Crime Branch
          </p>

          <div className="flex flex-col gap-4">

            <input 
              type="email" 
              placeholder="Registered Email"
              className="p-3 rounded bg-zinc-800 outline-none"
            />

            <button onClick={alert("Verified Successfully")} className="bg-red-600 p-3 w-full rounded hover:bg-red-800 hover:scale-105 transition duration-300">
              VERIFY
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Login;