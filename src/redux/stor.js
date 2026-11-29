import { configureStore } from "@reduxjs/toolkit";
import recipeReducer from "./reducers/recipeReducer"
import userReducer from "./reducers/userReducer"

export const mystore = configureStore({
    reducer: {
        myrecipe: recipeReducer,
        myuser: userReducer
    }
})