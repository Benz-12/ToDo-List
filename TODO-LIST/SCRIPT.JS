document.getElementById("task-form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const taskInput = document.getElementById("task-input");
    const startDate = document.getElementById("start-date").value;
    const endDate = document.getElementById("end-date").value;

    if (!taskInput.value.trim()) return;

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskInput.value;

    const info = document.createElement("div");
    info.className = "task-info";
    info.innerHTML = `<small>Start: ${startDate}<br>End: ${endDate}</small>`;

    const btns = document.createElement("div");
    btns.className = "task-buttons";

    const doneBtn = document.createElement("button");
    doneBtn.className = "done";
    doneBtn.textContent = "✔";
    doneBtn.onclick = () => li.classList.toggle("done");

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "✏";
    editBtn.onclick = () => {
        const newTask = prompt("Edit task:", span.textContent);
        if (newTask !== null) span.textContent = newTask;
    };

    const delBtn = document.createElement("button");
    delBtn.className = "delete";
    delBtn.textContent = "🗑";
    delBtn.onclick = () => li.remove();

    btns.append(doneBtn, editBtn, delBtn);
    li.append(span, info, btns);
    document.getElementById("task-list").appendChild(li);

    taskInput.value = "";
    document.getElementById("start-date").value = "";
    document.getElementById("end-date").value = "";
});