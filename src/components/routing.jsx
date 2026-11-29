import { Route } from "react-router-dom"
import { HomePage } from "./homePage"
import { Login } from "./login"
import { SignUp } from "./signUp"
import { AddRecipe } from "./addRecipe"
import { Routes } from "react-router-dom"


export const Routing =()=>{
    return(
        <Routes>
             <Route path="/myHome" element={<HomePage/>}/>   
            <Route path="/login" element={<Login/>}/>
            <Route path="/signup" element={<SignUp/>}/>
            <Route path="/addRecipe" element={<AddRecipe/>}/>
        </Routes>
    )
}

