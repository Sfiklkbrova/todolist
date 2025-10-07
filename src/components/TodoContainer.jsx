import React, { useState } from 'react'
import Todoinput from './Todoinput'
import Tasks from './Tasks'

function TodoContainer() {
    const [tasks, setTasks] = useState([])
    const [counter, setCounter] = useState(0)
      
    const addTask = (todo) => {
        if (todo.trim() == '') return
        const newTask = {
            id: counter + 1,
            todo
        }
        setTasks([newTask, ...tasks])
        setCounter(counter + 1)
    }

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id))
    }

    return (
        <div className='w-[25%] h-[70%] backdrop-blur-sm shadow-2xl rounded-3xl px-5 flex flex-col items-center gap-5'>
            <h1 className='mt-5 text-[26px] font-extrabold text-white'>To-do App</h1>
            <Todoinput addTask={addTask} />
            <Tasks tasks={tasks} deleteTask={deleteTask} />
        </div>
    )
}

export default TodoContainer
