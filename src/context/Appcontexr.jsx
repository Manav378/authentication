import axios from "axios";
import { createContext } from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import React from "react";
import { useEffect } from "react";
export const Appcontent = createContext()




export const AppContextProvider = (props)=>{
        const backendUrl = import.meta.env.VITE_BACKEND_URL 
       const [isLoggedin, setisLoggedin] = useState(false);
       const [userData, setuserData] = useState(false);
       
       const getUserData = async()=>{
           try {
               const {data} = await axios.get(backendUrl+ '/api/user/data')
               data.success ? setuserData(data.userData) : toast.error(data.message)
           } catch (error) {
               toast.error(error.message)
           }
       }
    const getAuthstate = async()=>{
        try {
            const {data} = await axios.get(backendUrl + '/api/auth/is-auth')
            if(data.success){
                setisLoggedin(true)
                getUserData()
            }
        } catch (error) {
            toast.error(error.message)
        }
    }


        useEffect(() => {
              axios.defaults.withCredentials = true;
            getAuthstate()
        }, []);

    const value = {
        backendUrl,
        isLoggedin, setisLoggedin,
        userData , setuserData,
        getUserData
    }


    return (

        <Appcontent.Provider value={value}>
            {props.children}
        </Appcontent.Provider>
        )
    
}