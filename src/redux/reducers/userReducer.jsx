import { createSlice } from "@reduxjs/toolkit"

const initialState = {
 users: [],
currentUser: null,
};

export const userSlice = createSlice({
    name:'user',
    initialState,
    reducers: {}})
    export default userSlice.reducer



