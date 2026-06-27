
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { update, ref } from "firebase/database";
import db from "../../firebase.config";

const Update = () => {

  let { state } = useLocation();
  let navigate = useNavigate();

  let [updatetask, setUpdateTask] = useState(state.task);

  let handleUpdate = () => {

    if (!updatetask) {
      alert("Task required");
      return;
    }

    update(ref(db, "todolist/" + state.id), {
      todo: updatetask,
    })
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-r from-purple-500 to-pink-400">
      <div className="container mx-auto">
        <div className="flex justify-center">
          <div className="py-20 text-center bg-white w-100 p-6 rounded-xl shadow-xl">

            <h2 className="text-[30px] font-bold text-indigo-600 pb-7">
              Update My Task
            </h2>

            <div className="flex gap-2 mb-4">
                <input
              value={updatetask}
              onChange={(e) => setUpdateTask(e.target.value)}
              type="text"
              placeholder="Enter your task..."
              className="border px-3 py-2 rounded w-full"/>
            <button
              onClick={handleUpdate}
              className="bg-indigo-500 text-white px-4 rounded cursor-pointer">
              Update
            </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Update;