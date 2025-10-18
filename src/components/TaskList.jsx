import { useState } from "react";
import { useTaskContext } from "../contexts/TaskContext";
import { LuCircleFadingPlus } from "react-icons/lu";
import { BsClockHistory } from "react-icons/bs";
import { BsThreeDotsVertical } from "react-icons/bs";
const TaskList = ({ searchTerm }) => {
  const { openTaskForm, tasks, deleteTask, toggleTaskcompleted } =
    useTaskContext();

  const [openDeleteId, setOpenDeleteId] = useState(null);

 const priorityOrder = {
  "#FF0000": 3, // Red
  "#FFFF00": 2, // Yellow
  "#00FF00": 1, // Green
};

  // Sort tasks by priority
  const sortedTasks = [...tasks].sort((a, b) => {
    const aPriority = priorityOrder[a.priority.toUpperCase()] || 0;
    const bPriority = priorityOrder[b.priority.toUpperCase()] || 0;
    return bPriority - aPriority;
  });

  // Filter tasks based on search term
  const filteredTasks = sortedTasks.filter((task) =>
    task.taskName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col p-3">
        {filteredTasks.length === 0 ? (
          <p className="text-center text-gray-500">No Tasks Found</p>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className="border p-2 mb-2 rounded transition-shadow duration-300"
              style={{
                borderColor: task.priority,
                boxShadow: `0 2px 10px ${task.priority}50`, // colored shadow
              }}
            >
              <div
                className="w-10 h-2 rounded-xl mb-1"
                style={{ backgroundColor: task.priority }}
              ></div>

              <div className="flex justify-between items-center">
                <p className="font-medium">{task.taskName}</p>

                <div className="relative">
                  <button
                    className={`absolute right-8 top-[-8px] bg-stone-700 text-white px-2 py-1 rounded ${
                      openDeleteId === task.id ? "block" : "hidden"
                    }`}
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                  <p
                    onClick={() =>
                      setOpenDeleteId(openDeleteId === task.id ? null : task.id)
                    }
                    className="cursor-pointer select-none px-2"
                  >
                   <BsThreeDotsVertical />
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-300">{task.taskDescription}</p>

              <div className="flex justify-between mt-2 px-2">
                <div className="flex gap-2 items-center text-xs">
                  <BsClockHistory />
                  <div className="flex gap-1">
                    <p>{task.startTime}</p>
                    <p>-</p>
                    <p>{task.endTime}</p>
                  </div>
                </div>
                <div>
                  <input
                    type="checkbox"
                    checked={task.completedTask}
                    onChange={() => toggleTaskcompleted(task.id)}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="px-4">
        <button
          className="flex justify-center items-center text-xl w-full border py-2 rounded-xl transition-colors"
          onClick={openTaskForm}
        >
          <LuCircleFadingPlus />
        </button>
      </div>
    </div>
  );
};

export default TaskList;
