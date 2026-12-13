import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    users: [
        {code:"1", userName:"ayala",email:"a@gmail.com",password:"12134",favoriteRecipes:[], admin: true},
        {code:"2", userName:"theila",email:"ac@gmail.com",password:"127534",favoriteRecipes:[], admin: false},
        {code:"3", userName:"michal",email:"ad@gmail.com",password:"125434",favoriteRecipes:[], admin: false},
        {code:"4", userName:"bat-sheva",email:"af@gmail.com",password:"120934",favoriteRecipes:[], admin: false},
        {code:"5", userName:"david",email:"ah@gmail.com",password:"132234",favoriteRecipes:[], admin: false},
        {code:"6", userName:"nafi",email:"ay@gmail.com",password:"12354",favoriteRecipes:[], admin: false},
        {code:"7", userName:"avighile",email:"ahg@gmail.com",password:"15234",favoriteRecipes:[], admin: false},
        {code:"8", userName:"tamar",email:"awe@gmail.com",password:"234",favoriteRecipes:[], admin: false},
        {code:"9", userName:"slomo",email:"akl@gmail.com",password:"12",favoriteRecipes:[], admin: false},
        {code:"10", userName:"yael",email:"aas@gmail.com",password:"12345",favoriteRecipes:[], admin: false}
    ],
    currentUser: null,
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setCurrentUser: (state, action) => {
            state.currentUser = action.payload
        },
        addUser: (state, action) => {
            state.users.push(action.payload)
        },
        addFavorite: (state, action) => {
            if (!state.currentUser.favoriteRecipes.includes(action.payload)) {
                state.currentUser.favoriteRecipes.push(action.payload)
                const user = state.users.find(u => u.code === state.currentUser.code)
                user.favoriteRecipes.push(action.payload)
            }
        }
    }
})

export const { setCurrentUser, addUser, addFavorite } = userSlice.actions
export default userSlice.reducer
