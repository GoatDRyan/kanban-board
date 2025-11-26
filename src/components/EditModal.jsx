import { useState, useEffect } from "react";

const EditModal = ({ isOpen, onClose, task, onSave }) => {
    const [title, setTitle] = useState("");
    const [info, setInfo] = useState("");

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setInfo(task.info || "");
        }
    }, [task]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
                
                <h2 className="text-xl font-bold mb-4">Edit Task</h2>

                <div className="flex flex-col gap-3">
                    <input
                        className="border p-2 rounded"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <textarea
                        rows="3"
                        className="border p-2 rounded resize-none"
                        value={info}
                        onChange={(e) => setInfo(e.target.value)}
                    />
                </div>

                <div className="flex justify-end gap-3 mt-5">
                    <button
                        className="px-4 py-2 border border-[#0081AF] rounded"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="px-4 py-2 bg-[#0081AF] text-white rounded"
                        onClick={() => {
                            onSave({ title, info });
                            onClose();
                        }}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditModal;
