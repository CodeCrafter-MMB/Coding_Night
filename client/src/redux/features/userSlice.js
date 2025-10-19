import { createSlice } from '@reduxjs/toolkit'



export const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,


    },
    reducers: {
        addUser: (state, action)=>{
            // return action.payload
            state.user = action.payload
            // console.log("User Added --->", action.payload) 
            // // console.log("User STATE ---> ", state.user) 
        },

        removeUser: (state) => {
           state.user = null
        }
    }
})

export const { addUser, removeUser } = userSlice.actions

export default userSlice.reducer