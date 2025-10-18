import { useState, useEffect, useRef } from "react";
import { useTaskContext } from "../contexts/TaskContext";
import TaskForm from "./TaskForm";
import { LuCircleFadingPlus } from "react-icons/lu";

const TodoTaskHandler = () => {
  const { openTaskForm, tasks } = useTaskContext();
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completedTask).length;
  const targetPercentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const requestRef = useRef();

  useEffect(() => {
    let current = animatedPercentage;

    const animate = () => {
      // Step size controls speed
      const step = Math.max(1, Math.abs(targetPercentage - current) / 10);

      if (current < targetPercentage) {
        current = Math.min(current + step, targetPercentage);
        setAnimatedPercentage(Math.round(current));
        requestRef.current = requestAnimationFrame(animate);
      } else if (current > targetPercentage) {
        current = Math.max(current - step, targetPercentage);
        setAnimatedPercentage(Math.round(current));
        requestRef.current = requestAnimationFrame(animate);
      }
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(requestRef.current);
  }, [targetPercentage]);

  return (
    <>
      <div className="flex justify-between px-3">
        <p>Tasks To Do</p>
        <div className="flex items-center gap-2">
          <div className="text-xs text-stone-400">{animatedPercentage}%</div>
          <div onClick={openTaskForm} className="cursor-pointer">
            <LuCircleFadingPlus />
          </div>
        </div>
      </div>
      <TaskForm />
    </>
  );
};

export default TodoTaskHandler;
