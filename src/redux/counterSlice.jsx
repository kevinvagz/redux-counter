
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name:'counterApp',
  initialState:{
    value:0
  },
          
  reducers:{     // ACTIONS :  are defined inside this reducers
    
    // function to increment value
    increment:(state,action )=>{
      state.value = state.value+action.payload
    },
    // function to decrement value
    decrement:(state, action)=>{
      state.value= state.value-action.payload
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