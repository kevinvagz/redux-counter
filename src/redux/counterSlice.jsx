
import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name:'counterApp',
  initialState:{
    value:0
  },
  reducers:{
    // actions are defined inside this reducers
    // function to increment value
    increment:(state)=>{
      state.value = state.value+1
    },
    // function to decrement value
    decrement:(state)=>{
      state.value= state.value-1
    },
    // function to reset value
    reset:(state)=>{
      state.value= 0
    }
  }
})
// action is required by the component to perform increment, decrement and reset
export const {increment, decrement, reset}= counterSlice.actions;

// reducer is required by the store
export default counterSlice.reducer;
