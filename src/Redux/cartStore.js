import { configureStore } from "@reduxjs/toolkit";
import productSlice from "../Redux/slices/produceSlice";
import whishlistSlice from "../Redux/slices/whishlistSlice";
import cartSlice from "../Redux/slices/cartSlice";


const cartStore = configureStore({
    reducer:{
        productReducer:productSlice,
        whishlistReducer:whishlistSlice,
        cartReducer:cartSlice,
    }
})
export default cartStore
