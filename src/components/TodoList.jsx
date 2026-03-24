import React from 'react'

const TodoList = ({todos, setTodos}) => {

    const deleteTodo =(i) => {
        const newTodo= todos.filter(el => el.id !==i)
        setTodos(newTodo)
    }

    const changeTodo =(i) => {
        const newTodo = todos.filter(el => {
            if (el.id === i){
                el.status = !el.status
            }
            return el
        })
        setTodos(newTodo)
    }
  return (
    <div>
         {
            todos.map(todo =>(
             <div className='div1' key ={todo.id}>
                <h1 style={{
                    textDecoration: todo.status && 'line-through'
                }}>{todo.title}</h1>
                <button className='btn1' onClick={() => deleteTodo(todo.id)}>Delete</button>
                <button className='btn2' onClick={() => changeTodo(todo.id)}>ChangeStatus</button>
             </div>
            ))
         }
    </div>
  )
}

export default TodoList