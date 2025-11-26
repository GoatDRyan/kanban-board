import { useState, useEffect } from "react";
import Column from "./Column.jsx";
import { loadData, saveData } from "../utils/storage.js";
import { DragDropContext } from "@hello-pangea/dnd";

const Board = () => {
    const [tasks, setTasks] = useState(() => loadData());

    const addTask = (columnID, taskData) => {
        const newTask = { id: Date.now(), title: taskData.title, info: taskData.info };
        setTasks(prev => ({
        ...prev,
        [columnID]: [...prev[columnID], newTask]
        }));
    };

    const deleteTask = (taskId, columnID) => {
        setTasks(prev => ({
            ...prev,
            [columnID]: prev[columnID].filter(t => t.id !== taskId)
        }));
    };

    const updateTask = (taskId, columnID, updatedData) => {
        setTasks(prev => ({
            ...prev,
            [columnID]: prev[columnID].map(t =>
                t.id === taskId ? { ...t, ...updatedData } : t
            )
        }));
    };

    const handleDragEnd = (result) => {
        const { source, destination } = result;
        if (!destination) return;
        if (source.droppableId === destination.droppableId && source.index === destination.index) return;
        const sourceCol = source.droppableId;
        const destCol = destination.droppableId;
        const sourceTasks = Array.from(tasks[sourceCol]);
        const destTasks = Array.from(tasks[destCol]);
        const [movedTask] = sourceTasks.splice(source.index, 1);
        destTasks.splice(destination.index, 0, movedTask);
        setTasks(prev => ({
            ...prev,
            [sourceCol]: sourceTasks,
            [destCol]: destTasks
        }));
    };

  useEffect(() => {
        saveData(tasks);
    }, [tasks]);

  return (
    <div className="min-h-screen p-4 md:p-10 font-sans">
        <DragDropContext onDragEnd={handleDragEnd}>
            {/* Grille responsive */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto items-start">
                
                <Column 
                    title="To Do"
                    columnID="todo"
                    tasks={tasks.todo} 
                    onAdd={(t) => addTask("todo", t)}
                    onDelete={deleteTask}
                    onUpdate={updateTask}
                />
                
                <Column 
                    title="In Progress"
                    columnID="inProgress"
                    tasks={tasks.inProgress} 
                    onAdd={(t) => addTask("inProgress", t)} 
                    onDelete={deleteTask}
                    onUpdate={updateTask}
                />
                
                <Column 
                    title="Done"
                    columnID="done"
                    tasks={tasks.done} 
                    onAdd={(t) => addTask("done", t)}
                    onDelete={deleteTask}
                    onUpdate={updateTask}
                />
            </div>
        </DragDropContext>
    </div>
  );
};

export default Board;