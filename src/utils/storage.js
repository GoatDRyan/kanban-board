function loadData(key = "tasks") {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : { todo: [], inProgress: [], done: [] };
}

function saveData(data, key = "tasks") {
    localStorage.setItem(key, JSON.stringify(data));
}

export { loadData, saveData };