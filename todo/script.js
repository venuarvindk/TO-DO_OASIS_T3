document.getElementById("taskForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let title = document.getElementById("title").value.trim();
    let description = document.getElementById("description").value.trim();

    if (!title || !description) {
        return;
    }

    let tableBody = document.getElementById("taskList");

    let row = document.createElement("tr");

    let titleCell = document.createElement("td");
    titleCell.textContent = title;
    row.appendChild(titleCell);

    let descCell = document.createElement("td");
    descCell.textContent = description;
    row.appendChild(descCell);

    let deleteCell = document.createElement("td");
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = function() {
        row.remove();
    };
    deleteCell.appendChild(deleteBtn);
    row.appendChild(deleteCell);

    tableBody.appendChild(row);

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
});

