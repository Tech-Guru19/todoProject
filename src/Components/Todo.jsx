import React, { useEffect, useState } from 'react'
import axios from "axios"


let gottenItem;



const Todo = () => {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState(null);
    const [go, setGo] = useState(false)


    useEffect(() => {
        axios.get("https://todoprojectbackend-1.onrender.com/getLastArray")
        .then((output)=>{
            const response = output.data.message[0].userInput
            const finalResponse = JSON.parse(response)
            console.log(finalResponse);
            
            setTasks(T=>finalResponse)           
        })
        .catch((error)=>{
            console.log(error);
        })
    }, [])
    

    useEffect(() => {
        if (go) {
            console.log(tasks);
        
            axios.post("https://todoprojectbackend-1.onrender.com/saveList",{
                userInput: JSON.stringify(tasks)
            })
            .then(()=>{
                console.log("sent to database successfully");
            })
            .catch((err)=>{
                console.log(err);
                
            })
        }
    }, [tasks])
    


    const handleChange = (e) => {
        setTask(e.target.value);
    };

    const handleAddOrUpdate = () => {
        setGo(G=>true)
        if (task.trim() === '') return;
        if (editId !== null) {
            const updated = tasks.map((item) =>
                item.id === editId ? { ...item, text: task } : item
            );
            setTasks(updated);
            setEditId(null);
        } else {
            const newTask = {
                id: Date.now(),
                text: task,
                completed: false,
            };
            setTasks([...tasks, newTask])
            setTask('');
            console.log(tasks);
        }
        
    };


    const handleDelete = (id) => {
        setGo(G=>true)
        const filtered = tasks.filter((item) => item.id !== id);
        setTasks(filtered);
        if (editId === id) {
            setTask('');
            setEditId(null);
        }
    };


    const handleEdit = (id) => {
        setGo(G=>true)
        const toEdit = tasks.find((item) => item.id === id);
        if (toEdit) {
            setTask(toEdit.text)
            setEditId(id);
        }
    };

    const handleToggleComplete = (id) => {
        setGo(G=>true)
        const updated = tasks.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
        );
        setTasks(updated);
    };


    return (
        <>
            <div className="todo-container">
                <h2 className="todo-title">Todo App</h2>
                <div className="todo-input-section">
                    <input
                        type="text"
                        className="todo-input"
                        placeholder="Add a new task..."
                        value={task}
                        onChange={handleChange}
                    />
                    <button className="todo-add-btn" onClick={handleAddOrUpdate} >
                        {editId !== null ? 'update' : 'Add'}
                    </button>
                </div>
                <ul className="todo-list">
                    {tasks.map((item) => (
                        <li key={item.id} className="todo-item">
                            <span className="todo-text" style={{
                                textDecoration: item.completed ? 'line-through' : 'none',
                                color: item.completed ? 'grey' : 'black',
                            }}
                            >
                                {item.text}
                            </span>
                            <div className="todo-actions">
                                <button className='todo-done-btn' onClick={() => handleToggleComplete(item.id)}>
                                    {item.completed ? 'undo' : 'Done'}
                                </button>
                                <button className="todo-edit-btn" onClick={() => handleEdit(item.id)} >
                                    Edit
                                </button>
                                <button className="todo-delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>

    );
}

export default Todo