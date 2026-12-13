import { Routes, Route } from "react-router-dom"
import { HomePage } from "./homePage"
import { Login } from "./login"
import { SignUp } from "./signUp"
import { AddRecipe } from "./addRecipe"
import { MoreInformation } from "./moreInformation"
import { Favorites } from "./favorites"

export const Routing = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/myHome" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/addRecipe" element={<AddRecipe />} />
            <Route path="/editRecipe/:code" element={<AddRecipe />} />
            <Route path="/moreInformation/:code" element={<MoreInformation />} />
            <Route path="/favorites" element={<Favorites />} />
        </Routes>
    )
}
