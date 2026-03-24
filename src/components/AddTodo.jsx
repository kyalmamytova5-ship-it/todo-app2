import React, { useState } from 'react'

const AddTodo = ({todos, setTodos}) => {

    const [val, setVal]= useState('')
    console.log(val);

    const addTodo =() => {
        setTodos([
            { 
            id: Date.now(),
            title: val,
            status: false,
            },
            ...todos            
        ])
        

    }
    
  return (
    <div>
        <input type="text" value={val} onChange={(el) => setVal(el.target.value)} />
        <button onClick={addTodo}>Add Todo</button>

    </div>
  )
}

export default AddTodo