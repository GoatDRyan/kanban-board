import { useState } from "react";
import TaskForm from "./taskForm";
import TaskCard from "./taskCard";
import EditModal from "./EditModal";
import { Droppable } from "@hello-pangea/dnd";

const Column = ({ title, tasks = [], onAdd, onDelete, onUpdate, columnID, index }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState(null);
  return (
    <div className="flex flex-col w-full md:w-80 shrink-0">
      <div className="bg-slate-100 rounded-xl shadow-md border border-slate-200 max-h-full flex flex-col">
        
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white rounded-t-xl sticky top-0 z-10">
          <h2 className="font-bold text-lg text-slate-800 uppercase tracking-wide">
            {title}
          </h2>
          {/* Badge compteur de tâches */}
          <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded-full">
            {tasks.length}
          </span>
        </div>

        {/* Zone du formulaire*/}
        <div className="p-3 bg-slate-50 border-b border-slate-200">
             <TaskForm onAdd={onAdd} />
        </div>

        {/* Liste des tâches*/}
        <Droppable droppableId={columnID}>
          {(provided) => (
            <div className="p-3 flex-1 overflow-y-auto space-y-3 min-h-[150px]" ref={provided.innerRef} {...provided.droppableProps}>
              {tasks.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-sm italic border-2 border-dashed border-slate-300 rounded-lg">
                    No tasks available.
                </div>
              ) : (
                tasks.map((task) => (
                  <TaskCard 
                    key={task.id} 
                    task={task}
                    index={index}
                    onDelete={() => onDelete(task.id, columnID)}
                    onOpenEdit={() => {
                        setTaskToEdit(task);
                        setIsModalOpen(true);
                    }}
                  />
                ))
              )}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
        <EditModal
            isOpen={isModalOpen}
            task={taskToEdit}
            onClose={() => setIsModalOpen(false)}
            onSave={(updatedData) => {
                onUpdate(taskToEdit.id, columnID, updatedData);
            }}
        />
      </div>
    </div>
  );
};

export default Column;