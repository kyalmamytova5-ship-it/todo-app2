import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";
import './components/Style.css'



const todoDB =[
  { id:0, title: 'Buy Bread', status:false},
  { id:1, title: 'Buy Water', status:false},
  { id:2, title: 'Buy Potato', status:true},
  { id:3, title: 'Buy Milk', status:false},
  { id:4, title: 'Buy Tomato', status:false},
  { id:5, title: 'Buy Melon', status:true},
]


function App() {

  const [todos, setTodos]=useState(todoDB)
  return (
    <div className="App">
     <AddTodo todos ={todos} setTodos={setTodos}/>
     <TodoList todos ={todos} setTodos={setTodos}/>
    </div>
  );
}

export default App;
