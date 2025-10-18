import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    // Update every minute
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);

    // Optional: Update immediately when the component mounts
    setCurrentDate(new Date());

    return () => clearInterval(interval);
  }, []);

  // Format date: Oct 15 2025
  const formattedDate = currentDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Format time: 11:31 AM
  const formattedTime = currentDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <nav className="p-3 border-b border-stone-600">
      <div className="flex justify-between items-center">
        <div>
          <p>Hey! UserName</p>
          <div className="flex gap-2 items-center text-xs">
            <p>{formattedDate}</p>
            <p>{formattedTime}</p>
          </div>
        </div>
        <div>
          <Link to="/login">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
