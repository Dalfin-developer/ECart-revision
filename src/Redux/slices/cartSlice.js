import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name:"cart",
    initialState:[],
    reducers:{
        //add to cart - view and wishlist component
        addToCart:(state,action)=>{            
            const existingItem = state.find(item=>item.id==action.payload.id)
            if(existingItem){
                existingItem.quantity += 1
                existingItem.totalPrice = existingItem.price*existingItem.quantity
            }
            else{
                state.push({...action.payload,quantity:1,totalPrice:action.payload.price})
            }
        },

        //remove cart item 
        removeFromcart:(state,action)=>{
           return  state.filter(item=>item.id!==action.payload)
        },

        incrementCart:(state,action)=>{
            const existingProduct = state.find(item=>item.id==action.payload)
            existingProduct.quantity += 1
            existingProduct.totalPrice = existingProduct.quantity *existingProduct.price
        },
         decrementCart:(state,action)=>{
            const existingProduct = state.find(item=>item.id==action.payload)
            existingProduct.quantity -= 1
            existingProduct.totalPrice = existingProduct.quantity *existingProduct.price
        },
        emptyCart:(state)=>{
            return []
        }

    }

})
export const{addToCart,removeFromcart,incrementCart,decrementCart,emptyCart}= cartSlice.actions
export default cartSlice.reducer
