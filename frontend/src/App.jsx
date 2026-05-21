import React from "react"
import logo from './assets/IndiaHomicideLogo.png';

function App() {

  return (
    <>
      <body class="bg-black flex justify-center items-center h-screen">
          <div class="flex flex-row">
              <img class="w-100 h-50 p-10" src={logo} alt=""/>
          </div>

          <div class="bg-zinc-900 text-white p-15 m-10 rounded-xl shadow-[0_0_20px_red]">

              <h1 class="text-4xl text-center font-bold text-red-500 mb-2">
                  India Homicide Bureau
              </h1>

              <p class="text-center text-gray-400 mb-6">
                  trusted Crime Branch
              </p>

              <div class="flex flex-col gap-4">

                  <input 
                      type="email" 
                      placeholder="Registered Email"
                      class="p-3 rounded bg-zinc-800 outline-none"
                  />


                  <button class="bg-red-600 p-3 w-full rounded hover:bg-red-800 transition duration-300">
                              verify
                  </button>

              </div>
              
          </div>

      </body>
    </>
  )
}

export default App
