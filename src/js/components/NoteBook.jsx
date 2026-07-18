import React from 'react'

const NoteBook = ({ tasks, removeTask }) => {
  return (
    <div className="col-auto p-4">
    <div className="container d-flex justify-content-between noteBookMetal">
      <div className="bg-secondary rounded border border-black metal"></div>
      <div className="bg-secondary rounded border border-black metal"></div>
      <div className="bg-secondary rounded border border-black metal"></div>
      <div className="bg-secondary rounded border border-black metal"></div>
      <div className="bg-secondary rounded border border-black metal"></div>
      <div className="bg-secondary rounded border border-black metal"></div>
      <div className="bg-secondary rounded border border-black metal"></div>
    </div>
    <div className="row bg-warning-subtle border border-black pt-5 px-3 papper">
      <div id="text" className="">
        <h3>Cosas por hacer:</h3>
        <ul>
          {tasks.map((task) => (
            <li className="d-flex justify-content-between mb-2" key={task.id}>
              {task.label}
              <button onClick={() => removeTask(task.id)} className="btn btn-success btn-sm ms-2">
                <i class="fa-solid fa-trash"></i>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
  )
}

export default NoteBook;
