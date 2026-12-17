//  Create a Redux Store

import { configureStore } from "@reduxjs/toolkit";
import slice from "./counterSlice";     


export const store = configureStore({
    reducer: {
      counter:  slice,

    }
})

export default store