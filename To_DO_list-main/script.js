document.addEventListener('DOMContentLoaded', function() {
    const addBtn = document.getElementById('addBtn');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    addBtn.addEventListener('click', function() {
        const taskValue = taskInput.value;

        if (taskValue === "") {
            alert("Please enter a task!");
            return;
        }

        // 1. CREATE: Create the new list item element
        const li = document.createElement('li');
        
        // 2. CONFIGURE: Set the internal HTML (Task name + Delete button)
        li.innerHTML = `
            <span>${taskValue}</span>
            <button class="delete-btn">Delete</button>
        `;

        // 3. APPEND: Add it to the task list on the page
        taskList.appendChild(li);

        // 4. CLEAR: Clear the input box for the next task
        taskInput.value = "";

        // 5. DELETE LOGIC: Add functionality to the new delete button
        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', function() {
            li.remove(); // Removes the element from the DOM
        });
    });
});