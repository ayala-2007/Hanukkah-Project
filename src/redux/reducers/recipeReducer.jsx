import { createSlice } from "@reduxjs/toolkit"

const initialState = {
 recipes: [
    {
        code:"1",
        recipeName:"cake",
        description:"bla bla bla",
         img:"hello.jpg",
         servings:"4",
         prepTime:20,
         category:"parve",
         difficulty:1,
         ingredients:[{name:"sugar",amount:2},
                      {name:"sugar",amount:1}],
        instructions:"Mix and mix",
        userCode:"1"
        },
    {
        code:"2",
        recipeName:"cake",
        description:"bla bla bla",
         img:"hi.jpg",
         servings:"4",
         prepTime:38,
         category:"besary",
         difficulty:2,
         ingredients:[{name:"sugar",amount:6},
                      {name:"sugar",amount:7}],
        instructions:"Mix and mix",
        userCode:"4"
        },
    {
        code:"3",
        recipeName:"cake",
        description:"bla bla bla",
         img:"omg.jpg",
         servings:"4",
         prepTime:30,
         category:"chalavi",
         difficulty:3,
         ingredients:[{name:"sugar",amount:2},
                      {name:"sugar",amount:7}],
        instructions:"Mix and mix",
        userCode:"8"
        },
    {
        code:"4",
        recipeName:"cake",
        description:"bla bla bla",
         img:"one.jpg",
         servings:"4",
         prepTime:38,
         category:"parve",
         difficulty:4,
         ingredients:[{name:"sugar",amount:2},
                      {name:"sugar",amount:7}],
        instructions:"Mix and mix",
        userCode:"7"
        },
    {
        code:"5",
        recipeName:"cake",
        description:"bla bla bla",
         img:"hello.jpg",
         servings:"4",
         prepTime:38,
         category:"parve",
         difficulty:5,
         ingredients:[{name:"sugar",amount:2},
                      {name:"sugar",amount:7}],
        instructions:"Mix and mix",
        userCode:"5"
        },
    {
        code:"6",
        recipeName:"cake",
        description:"bla bla bla",
         img:"hi.jpg",
         servings :"4",
         prepTime:38,
         category :"parve",
         difficulty:6,
         ingredients:[{name :"sugar",amount :3},
                      {name :"sugar",amount :7}],
        instructions :"Mix and mix",
        userCode :"3"
        },
    {
        code :"7",
        recipeName :"cake",
        description :"bla bla bla",
         img :"omg.jpg",
         servings :"4",
         prepTime :38,
         category :"parve",
         difficulty :7,
         ingredients:[{name :"sugar",amount :3},
                      {name :"sugar",amount :7}],
        instructions :"Mix and mix",
        userCode :"5"},
    {
        code:"8",
        recipeName:"cake",
        description:"bla bla bla",
         img:"omg.jpg",
         servings:"4",
         prepTime:38,
         category:"parve",
         difficulty:8,
         ingredients:[{name:"sugar",amount:3},
                      {name:"sugar",amount:6}],
        instructions:"Mix and mix",
        userCode:"6"},
    {
        code:"9",
        recipeName:"cake",
        description:"bla bla bla",
         img:"one.jpg",
         servings:"4",
         prepTime:38,
         category:"parve",
         difficulty:9,
         ingredients:[{name:"sugar",amount:3},
                      {name:"sugar",amount:9}],
        instructions:"Mix and mix",
        userCode:"8"},
    {
        code:"10",
        recipeName:"cake",
        description:"bla bla bla",
         img:"hello.jpg",
         servings:"4",
         prepTime:40,
         category:"parve",
         difficulty:10,
         ingredients:[{name:"sugar",amount:2},
                      {name:"sugar",amount:7}],
        instructions:"Mix and mix",
        userCode:"6"},
 ],
};

export const recipeSlice = createSlice({
    name: 'recipe',
    initialState,
    reducers: {
        deleteRecipe: (state, action) => {
            state.recipes = state.recipes.filter(r => r.code !== action.payload)
        },
        addRecipe: (state, action) => {
            state.recipes.push(action.payload)
        },
        updateRecipe: (state, action) => {
            state.recipes = state.recipes.map(r =>
                r.code === action.payload.code ? action.payload : r)
        }
    }
})

export const { deleteRecipe, addRecipe, updateRecipe } = recipeSlice.actions
export default recipeSlice.reducer

    