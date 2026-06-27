import React,{useState,useEffect} from 'react'
import { ref, set,push,onValue,remove } from "firebase/database";
import db from '../firebase.config';
import { log } from 'firebase/firestore/pipelines';
import { Link } from "react-router-dom";

const App = () => {
const [task,  setTask] = useState("")
const [alltasks,setAlltasks]=useState([])

  const handleAddTask = () => {
    if (!task) {
      alert ("task is required")
    }
    else {
      set(push(ref(db, "todolist/")),{
        todo:task,
      })

      .then (() => {
        setTask("");
      })
      .catch ((err) => {
        setTask(err.message);
      })
  }
  }
  


  const handleTask = (e) => {
    setTask (e.target.value)
  }


  useEffect(()=>{
    const todoRef = ref(db, "todolist/");

  onValue(todoRef, (snapshot) => {
    let array = []
    snapshot.forEach((item)=>{

    array.push({ ...item.val(), id: item.key})
  
    })
    setAlltasks(array)
});

  }, [])

  // deleted
  const handleTaskDeleted =(id)=>{
   remove(ref(db, "todolist/" + id));
  }
  

  return (
    
    <section className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-400 to-indigo-600">

      <div className="bg-white w-100 p-6 rounded-xl shadow-xl">

        <h1 className="text-center text-2xl font-bold text-indigo-600 mb-4">
          My Todo
        </h1>

        <div className="flex gap-2 mb-4">

          <input
            onChange={handleTask}
            value={task}
            type="text"
            placeholder="Enter your task..."
            className="border px-3 py-2 rounded w-full"
          />

          <button
            onClick={handleAddTask}
            className="bg-indigo-500 text-white px-4 rounded cursor-pointer"
          >
            Add
          </button>

        </div>

        <div className="space-y-2">

          {alltasks.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-100 p-2 rounded"
            >

              <h2>{item.todo}</h2>

              <div className="flex gap-2">

                <Link to="/edit" state={{ id: item.id, task: item.todo }}>
                  <button className="bg-indigo-500 text-white px-4 rounded cursor-pointer">Edit</button>
                </Link>

                <button
                  onClick={() => handleTaskDeleted(item.id)}
                  className="bg-red-500 text-white px-4 rounded cursor-pointer">
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default App

