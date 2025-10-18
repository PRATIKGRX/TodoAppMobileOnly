import { useState } from "react";
import { useTaskContext } from "../contexts/TaskContext";

const TaskForm = () => {
  const { closeTaskForm, isOpenTaskForm, addTasks } = useTaskContext();

  // Current time
  const now = new Date();
  const currentHour24 = now.getHours();
  const currentMinute = now.getMinutes();
  const currentPeriod = currentHour24 >= 12 ? "PM" : "AM";
  const currentHour = currentHour24 % 12 || 12;

  // End time default (+10 minutes)
  const endDate = new Date(now.getTime() + 10 * 60 * 1000);
  const endHour24 = endDate.getHours();
  const endMinute = endDate.getMinutes();
  const endPeriodInitial = endHour24 >= 12 ? "PM" : "AM";
  const endHour = endHour24 % 12 || 12;

  // Hour/minute arrays
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  // Form states
  const [taskName, setTaskName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [priority, setPriority] = useState("#FFDC2E");

  const [selectedHour, setSelectedHour] = useState(currentHour);
  const [selectedMinute, setSelectedMinute] = useState(currentMinute);
  const [period, setPeriod] = useState(currentPeriod);

  const [selectedEndHour, setSelectedEndHour] = useState(endHour);
  const [selectedEndMinute, setSelectedEndMinute] = useState(endMinute);
  const [endPeriod, setEndPeriod] = useState(endPeriodInitial);
  const [alertMsg, setAlertMsg] = useState("");
  
  const priorityColors = { 1: "#00FF00", 3: "#FFFF00", 5: "#FF0000" };
  
  const handlePriorityChange = (value) => {
    const val = parseInt(value);
    let snappedVal = val < 2 ? 1 : val < 4 ? 3 : 5;
    setPriority(priorityColors[snappedVal]);
  };

  // Helper to convert 12-hour time to minutes from midnight
  const timeToMinutes = (hour, minute, periodVal) => {
    const hour24 = periodVal === "AM" ? (hour === 12 ? 0 : hour) : (hour === 12 ? 12 : hour + 12);
    return hour24 * 60 + minute;
  };

  // Get current time in minutes
  const currentTimeMinutes = currentHour24 * 60 + currentMinute;
  
  // Get selected start time in minutes (recalculated on every render)
  const startTimeMinutes = timeToMinutes(selectedHour, selectedMinute, period);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (taskName.trim() === "") {
      setAlertMsg("Task name cannot be empty!");
      return;
    } else {
      setAlertMsg("");
    }

    // Convert times to total minutes
    const startTotal = timeToMinutes(selectedHour, selectedMinute, period);
    const endTotal = timeToMinutes(selectedEndHour, selectedEndMinute, endPeriod);

    if (endTotal <= startTotal) {
      setAlertMsg("End time must be after start time!");
      return;
    }

    const newTask = {
      id: Date.now(),
      taskName,
      taskDescription,
      priority,
      startTime: `${String(selectedHour).padStart(2, "0")}:${String(
        selectedMinute
      ).padStart(2, "0")} ${period}`,
      endTime: `${String(selectedEndHour).padStart(2, "0")}:${String(
        selectedEndMinute
      ).padStart(2, "0")} ${endPeriod}`,
      completedTask: false,
    };

    addTasks(newTask);
    closeTaskForm();

    // Reset form to defaults
    setTaskName("");
    setTaskDescription("");
    setPriority("#FFDC2E");
    setSelectedHour(currentHour);
    setSelectedMinute(currentMinute);
    setPeriod(currentPeriod);
    setSelectedEndHour(endHour);
    setSelectedEndMinute(endMinute);
    setEndPeriod(endPeriodInitial);
    setAlertMsg("");
  };

  const getSliderValue = (color) => {
    return Number(
      Object.keys(priorityColors).find((key) => priorityColors[key] === color)
    );
  };
  
  const handleFocus = () => {
    setAlertMsg("");
  };

  return (
    <div
      className={
        isOpenTaskForm
          ? "fixed inset-0 h-screen w-screen block"
          : "fixed inset-0 h-screen w-screen hidden"
      }
    >
      <div
        className="relative z-0 h-full w-full flex justify-center items-center backdrop-blur-sm"
        onClick={closeTaskForm}
      >
        <div
          className="relative z-10 w-[90%] border rounded-xl border-stone-600 px-4 py-8 overflow-auto bg-black flex flex-col gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="absolute top-2 right-4 cursor-pointer"
            onClick={closeTaskForm}
          >
            x
          </div>

          {/* Task Name */}
          <label>
            <p>Task Name</p>
            <input
              type="text"
              placeholder="Enter Your Task"
              className="border w-full border-stone-600 focus:outline-0 focus:ring focus:ring-stone-600 py-1 px-2 rounded-sm"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              onFocus={handleFocus}
            />
          </label>

          {/* Task Description */}
          <label>
            <p>Description</p>
            <textarea
              placeholder="Describe your Task"
              className="border w-full border-stone-600 focus:outline-0 focus:ring focus:ring-stone-600 py-1 px-2 rounded-sm resize-none h-40"
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
            />
          </label>

          {/* Priority */}
          <p>Priority Level</p>
          <div className="flex gap-4 items-center px-2 py-1 bg-gradient-to-r from-[#081400] to-[#350000] rounded-xl border border-stone-600 shadow-sm">
            {/* Custom Styled Range Slider */}
            <div className="relative flex-1">
              <style jsx>{`
                input[type="range"]::-webkit-slider-thumb {
                  appearance: none;
                  width: 20px;
                  height: 20px;
                  rounded: 9999px;
                  background: ${priority};
                  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
                    0 2px 4px -1px rgba(0, 0, 0, 0.06);
                  cursor: pointer;
                  transition: all 0.2s;
                }
                
                input[type="range"]::-moz-range-thumb {
                  width: 20px;
                  height: 20px;
                  border-radius: 9999px;
                  background: ${priority};
                  border: none;
                  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
                    0 2px 4px -1px rgba(0, 0, 0, 0.06);
                  cursor: pointer;
                  transition: all 0.2s;
                }
                
              `}</style>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={getSliderValue(priority)}
                onChange={(e) => handlePriorityChange(e.target.value)}
                className="w-full h-2 bg-stone-600 rounded-full appearance-none cursor-pointer"
              />
            </div>

            {/* Color Indicator with Animation */}
            <div className="relative ">
              <div
                className="h-5 w-5 rounded-lg shadow-md transition-all duration-300  "
                style={{ backgroundColor: priority }}
              />
              <div className="absolute inset-0 rounded-lg bg-white opacity-0 transition-opacity duration-300" />
            </div>
          </div>

          {/* Schedule */}
          <p>Schedule</p>
          <div className="flex flex-col gap-4">
            {/* Start Time */}
            <div>
              <p>Start Time</p>
              <div className="flex gap-2">
                <select
                  value={selectedHour}
                  onChange={(e) => setSelectedHour(Number(e.target.value))}
                  className="bg-black text-white border border-stone-600 rounded px-2 py-1"
                >
                  {hours.map((h) => {
                    const testTime = timeToMinutes(h, selectedMinute, period);
                    return (
                      <option
                        key={h}
                        value={h}
                        disabled={testTime < currentTimeMinutes}
                        className="bg-black text-white"
                      >
                        {h}
                      </option>
                    );
                  })}
                </select>

                <select
                  value={selectedMinute}
                  onChange={(e) => setSelectedMinute(Number(e.target.value))}
                  className="bg-black text-white border border-stone-600 rounded px-2 py-1"
                >
                  {minutes.map((m) => {
                    const testTime = timeToMinutes(selectedHour, m, period);
                    return (
                      <option
                        key={m}
                        value={m}
                        disabled={testTime < currentTimeMinutes}
                        className="bg-black text-white"
                      >
                        {m.toString().padStart(2, "0")}
                      </option>
                    );
                  })}
                </select>

                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="bg-black text-white border border-stone-600 rounded px-2 py-1"
                >
                  {["AM", "PM"].map((p) => {
                    const testTime = timeToMinutes(selectedHour, selectedMinute, p);
                    return (
                      <option
                        key={p}
                        value={p}
                        disabled={testTime < currentTimeMinutes}
                        className="bg-black text-white"
                      >
                        {p}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>

            {/* End Time */}
            <div>
              <p>End Time</p>
              <div className="flex gap-2">
                <select
                  value={selectedEndHour}
                  onChange={(e) => setSelectedEndHour(Number(e.target.value))}
                  className="bg-black text-white border border-stone-600 rounded px-2 py-1"
                >
                  {hours.map((h) => {
                    const testTime = timeToMinutes(h, selectedEndMinute, endPeriod);
                    return (
                      <option
                        key={h}
                        value={h}
                        disabled={testTime <= startTimeMinutes}
                        className="bg-black text-white"
                      >
                        {h}
                      </option>
                    );
                  })}
                </select>

                <select
                  value={selectedEndMinute}
                  onChange={(e) => setSelectedEndMinute(Number(e.target.value))}
                  className="bg-black text-white border border-stone-600 rounded px-2 py-1"
                >
                  {minutes.map((m) => {
                    const testTime = timeToMinutes(selectedEndHour, m, endPeriod);
                    return (
                      <option
                        key={m}
                        value={m}
                        disabled={testTime <= startTimeMinutes}
                        className="bg-black text-white"
                      >
                        {m.toString().padStart(2, "0")}
                      </option>
                    );
                  })}
                </select>

                <select
                  value={endPeriod}
                  onChange={(e) => setEndPeriod(e.target.value)}
                  className="bg-black text-white border border-stone-600 rounded px-2 py-1"
                >
                  {["AM", "PM"].map((p) => {
                    const testTime = timeToMinutes(selectedEndHour, selectedEndMinute, p);
                    return (
                      <option
                        key={p}
                        value={p}
                        disabled={testTime <= startTimeMinutes}
                        className="bg-black text-white"
                      >
                        {p}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
          </div>
          {alertMsg && <p style={{ color: "red" }}>{alertMsg}</p>}
          <button
            className="border border-stone-600 rounded-sm  mt-4 px-4 py-2"
            onClick={handleSubmit}
          >
            Create Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskForm;