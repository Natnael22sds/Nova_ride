import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";


export default function Login(){

  const navigate =
    useNavigate();


  const [email,setEmail] =
    useState("");

  const [password,setPassword] =
    useState("");



  async function handleLogin(){

    try{


      const response =
        await api.post(
          "/auth/login",
          {
            email,
            password
          }
        );



      const data =
        response.data.data;



      localStorage.setItem(
        "token",
        data.token
      );



      localStorage.setItem(
        "user",
        JSON.stringify(
          data.user
        )
      );



      if(
        data.user.role === "ADMIN" ||
        data.user.role === "DISPATCHER"
      ){

        navigate(
          "/dispatcher"
        );

      }



    }catch(error:any){


      console.error(error);


      alert(
        error.response?.data?.message ||
        "Login failed"
      );


    }


  }



  return (

    <div
      className="
      min-h-screen
      bg-gray-100
      flex
      items-center
      justify-center
      "
    >


      <div
        className="
        bg-white
        p-8
        rounded-xl
        shadow
        w-96
        "
      >


        <h1
          className="
          text-3xl
          font-bold
          mb-6
          "
        >

          NovaRide Admin Login

        </h1>



        <input

          className="
          w-full
          border
          p-3
          rounded-lg
          mb-4
          "

          placeholder="Email"

          value={email}

          onChange={
            e=>setEmail(e.target.value)
          }

        />



        <input

          className="
          w-full
          border
          p-3
          rounded-lg
          mb-6
          "

          placeholder="Password"

          type="password"

          value={password}

          onChange={
            e=>setPassword(e.target.value)
          }

        />



        <button

          onClick={handleLogin}

          className="
          w-full
          bg-black
          text-white
          py-3
          rounded-lg
          "

        >

          Login

        </button>


      </div>


    </div>

  );

}