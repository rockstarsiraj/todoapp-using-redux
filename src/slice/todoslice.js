import { createSlice } from "@reduxjs/toolkit";
const initialState={
    todos:[],
}
const todoslice=createSlice({
    name:'todo',
    initialState,
    reducers:{
        addtodo:(state,action)=>{
            state.todos.push(action.payload) //immer is retrun new state
        },
        deletetodo:(state,action)=>{
            state.todos=state.todos.filter(todo => todo.id !== action.payload.id)

        }

    }
})
export const {addtodo,deletetodo}=todoslice.actions;
export default todoslice.reducer;
