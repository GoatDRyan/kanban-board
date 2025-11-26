import { useState } from "react";

const TaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [info, setInfo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;
    onAdd({ title, info });
    setTitle("");
    setInfo("");
  };

  return (
    <div className="flex justify-center mt-10">
      <form 
        onSubmit={handleSubmit} 
        className="w-full max-w-md bg-[#EAD2AC] p-6 rounded-xl shadow-lg text-gray-800 flex flex-col gap-4"
      >
        <h2 className="text-xl font-bold text-[#5A4625] mb-2">New Task</h2>
        
        {/* Champ Titre */}
        <div className="flex flex-col gap-1">
          <label className="font-semibold text-sm">Title</label>
          <input 
            type="text" 
            placeholder="Task title"
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            className="p-2 rounded-md border border-[#D4C09A] focus:outline-none focus:ring-2 focus:ring-[#5A4625] bg-white/90 placeholder-gray-400"
          />
        </div>

        {/* Champ Info */}
        <div className="flex flex-col gap-1">
          <label className="font-semibold text-sm">Description</label>
          <textarea 
            rows="3"
            placeholder="E.g., Buy milk, bread, and eggs."
            value={info} 
            onChange={(e) => setInfo(e.target.value)} 
            className="p-2 rounded-md border border-[#D4C09A] focus:outline-none focus:ring-2 focus:ring-[#5A4625] bg-white/90 placeholder-gray-400 resize-none"
          />
        </div>

        {/* Bouton */}
        <button 
          type="submit" 
          className="mt-2 bg-white text-[#EAD2AC] font-bold py-2 px-4 rounded-md"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;