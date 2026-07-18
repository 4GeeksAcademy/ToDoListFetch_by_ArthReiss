import { useState } from "react";

const NewTask = ({ addTask }) => {
  const [newTask, setNewTask] = useState("");

  const SubmitTask = (e) => {
    e.preventDefault();
    if (newTask.trim() === "") {
      alert("¡No puedes subir una tarea vacía!")
    } else {
      addTask(newTask);
      setNewTask("");
      return
    }
};
  return (
    <div className="col-auto p-4 bg-body rounded">
      <form className="mb-3">
        <label htmlFor="newTask" className="m-2 form-label">
          Nueva tarea
        </label>
        <input
          type="text"
          required
          className="form-control"
          name="newTask"
          id="newTask"
          placeholder="Escribe aqui"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          onClick={SubmitTask}
          type="submit"
          className="btn btn-primary m-2"
        >
          Agregar
        </button>
      </form>
    </div>
  );
};

export default NewTask;
