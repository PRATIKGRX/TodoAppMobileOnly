import { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBox from "../components/SearchBox";
import TodoTaskHandler from "../components/TodoTaskHandler";
import TaskList from "../components/TaskList";
import Footer from "../components/Footer";
import TaskForm from "../components/TaskForm";
import { TaskProvider } from "../contexts/TaskContext";
const Home = () => {
  const [searchTerm, setSearchTerm] = useState(""); // lifted up
  return (
    <>
      <header>
        <Navbar />
      </header>

      <main>
        <div>
          <SearchBox searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>

        <TaskProvider>
          <div>
            <TodoTaskHandler />
          </div>
          <div>
            <TaskList searchTerm={searchTerm} /> 
          </div>
          <TaskForm />
        </TaskProvider>
      </main>

      <div>
        <Footer />
      </div>
    </>
  );
};

export default Home;
