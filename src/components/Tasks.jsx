import React from 'react'
import { MdOutlineDeleteOutline } from 'react-icons/md'

function Tasks({ tasks, deleteTask }) {
    return (
        <div className='w-full flex flex-col gap-5'>
            {tasks.map((task) => (
                <div key={task.id}
                    className='bg-white/20 shadow-[0_5px_5px_rgba(0,0,0,0.3)] w-full flex justify-between text-[18px] items-center p-[10px_15px] rounded-[20px] text-white'
                >
                    <p>{task.todo}</p>
                    <span
                        className='bg-purple-400 p-[4px] rounded-full'
                        onClick={() => deleteTask(task.id)}
                    >
                        <MdOutlineDeleteOutline className='cursor-pointer' size={22} />
                    </span>
                </div>
            ))}
        </div>
    )
}

export default Tasks