import { useState } from "react";
import NoteBook from "./NoteBook";
import NewTask from "./NewTask";
import User from "./User";

function Home() {
  const [tasks, setTasks] = useState([]);
  const addTask = async (task) => {
    try {
      const response = await fetch(
        `https://playground.4geeks.com/todo/todos/${user}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            label: task,
            is_done: false,
          }),
        },
      );
      if (response.ok) {
        const data = await response.json();
        setTasks([...tasks, data]);
      } else {
        console.error("Error al crear la tarea", response.status);
      }
    } catch (error) {
      console.error("Error en la ejecución", error);
    }
  };

  const removeTask = async (taskId) => {
    try {
      const response = await fetch(
        `https://playground.4geeks.com/todo/todos/${taskId}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        const updatedTasks = tasks.filter((task) => task.id !== taskId);
        setTasks(updatedTasks);
      } else {
        console.error("Error al eliminar la tarea de la API", response.status);
      }
    } catch (error) {
      console.error("Error en la ejecución de la eliminación", error);
    }
  };

  const [user, setUser] = useState("");
  const logIn = async (userName) => {
    try {
      const response = await fetch(
        `https://playground.4geeks.com/todo/users/${userName}`,
      );

      if (response.status === 404) {
        const createResponse = await fetch(
          `https://playground.4geeks.com/todo/users/${userName}`,
          {
            method: "POST",
          },
        );
        if (createResponse.ok) {
          setUser(userName);
          setTasks([]);
        }
      } else if (response.ok) {
        const data = await response.json();
        setUser(userName);
        if (data.todos) {
          setTasks(data.todos);
        }
      }
    } catch (error) {
      console.error("Error en la ejecución del LogIn", error);
    }
  };
  return (
    <div>
      {user === "" ? (
        <div className="row vh-100 d-flex justify-content-center align-items-center">
          <User onLogIn={logIn} />
        </div>
      ) : (
        <>
          <div className="row vh-100 align-items-center justify-content-center">
            <h1 className="text-center ">Unas tareas</h1>
            <NewTask addTask={addTask} />
            <NoteBook tasks={tasks} removeTask={removeTask} />
          </div>
        </>
      )}
    </div>
  );
}

export default Home;