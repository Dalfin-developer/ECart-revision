import { createSlice } from "@reduxjs/toolkit";


const whishlistSlice = createSlice({
    name:"whisllist",
    initialState:[],
    reducers:{
        //Add to whishlist call by view componet
        addToWhishList:(state,action)=>{
            state.push(action.payload)
        },
        // remove from whishilst called by whishlist component
        removeFromWhishlist:(state,action)=>{
           return state.filter(item=>item.id!==action.payload)
        }
    }
})
export const {addToWhishList,removeFromWhishlist} = whishlistSlice.actions
export default whishlistSlice.reducer