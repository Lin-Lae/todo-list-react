import React, { useState } from "react";

function App () {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    function addTask() {
        setTasks([...tasks, task]);
        setTask("");
      }

    return (
        <div className="container">
          <h1>My To-Do List</h1>
          <div className="input-box">
            <input 
            type="text"
            value={task}
            placeholder="Enter a task..."
            onChange={(e)=> setTask(e.target.value)}
            />
            <button onClick={addTask} >Add</button>
          </div>
          <ul>{tasks.map((task, id) => (<li key={id}>{task}</li>))}</ul>

      </div>
    );
    
}

export default App; 