import React, { useState } from 'react'
import { FiPlus } from 'react-icons/fi'

function Todoinput({ addTask }) {
    const [inputValue, setInputValue] = useState('')

    const handleAdd = () => {
        addTask(inputValue)
        setInputValue('')
    }

    return (
        <div className='w-full flex gap-4'>
            <input
                className='bg-white/30 shadow-[0_5px_5px_rgba(0,0,0,0.5)] w-full p-[10px_20px] outline-none rounded-2xl text-white'
                type="text"
                placeholder='Add your task'
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />
            <button
                className='cursor-pointer bg-white/30 shadow-[0_5px_5px_rgba(0,0,0,0.5)] text-white font-bold rounded-full p-[10px]'
                onClick={handleAdd}
            >
                <FiPlus size={24} />
            </button>
        </div>
    )
}

export default Todoinput
