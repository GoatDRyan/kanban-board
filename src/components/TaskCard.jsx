import { Draggable } from "@hello-pangea/dnd";

const TaskCard = ({ task, onDelete, onOpenEdit, index }) => {

  return (
    <Draggable draggableId={String(task.id)} index={index}>
      {(provided) => (
        <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
        >
          <div className="bg-white border-l-4 border-[#0081AF] rounded-r-lg p-4 mb-3 shadow-sm flex justify-between items-start gap-3">
            
            {/* Partie Gauche : Le texte */}
            <div className="flex-1 min-w-0 cursor-pointer" onClick={()=> onOpenEdit(task)}>
              <h3 className="font-bold text-gray-800 text-lg leading-tight break-words">
                  {task.title}
              </h3>
              
              {task.info && (
                <p className="text-gray-600 text-sm mt-1 break-words">
                      {task.info}
                </p>
              )}
            </div>

            {/* Partie Droite : Le bouton supprimer */}
            <button
              type="button"
              className="text-gray-400 hover:text-red-500"
              title="Supprimer la tâche"
              aria-label="Supprimer la tâche"
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
            >
              ✕
            </button>

          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;