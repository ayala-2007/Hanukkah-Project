import { createSlice } from "@reduxjs/toolkit"

const initialState = {
 recipes: [],
};

export const recipeSlice = createSlice({
    name:'recipe',
    initialState,
    reducers: {}})
    export default recipeSlice.reducer

    