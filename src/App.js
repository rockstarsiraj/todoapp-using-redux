
import { useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import './App.css';
import { addtodo,deletetodo } from './slice/todoslice';
import {v4 as uuid} from 'uuid';

function App() {
  const [inputText,setInputText]=useState("");
  const dispatch=useDispatch();
  const {todos}=useSelector(state => state.todos);
  console.log({todos});
  const onaddtodoclick=()=>{
    dispatch(addtodo({
      id:uuid(),
      todo: inputText
    }
    ));
    setInputText('');

  }
  const ondeleteclick=(id)=>{
    dispatch(deletetodo({
      id:id
    }))

  }
  return (
    <>
    <div className="App bg-slate-200 w-screen h-screen text-2xl">
      <h1 className='text-purple-600 pt-4'>Todo App</h1>
      <div>
      <input value={inputText} onChange={(e)=> setInputText(e.target.value)} placeholder='Enter a todo...'/>
      <button onClick={onaddtodoclick}>Add</button>
    </div>
    {
      todos?.length >0 && todos.map(todo =>(
        <div>
          <span>{todo.todo}</span>
          <button onClick={() => ondeleteclick(todo.id)}className=' text-white font-serif  bg-red-500 hover:bg-red-700'>Delete</button>
        </div>
      ))
    }
    </div>
    
    </>
  );
}

export default App;
