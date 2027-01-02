
window.addEventListener('load', () => {

    // 1. Select HTML Elements
    const form = document.querySelector("#new-task-form");
    const input = document.querySelector("#new-task-input");
    const list = document.querySelector("#tasks");


    // 2. Form Submit Event
    form.addEventListener('submit', (e) => {

        e.preventDefault();

        const task = input.value.trim();

        if (task === "") {
            alert("Please enter a task!");
            return;
        }


        // 3. Create Task Structure

        // Main task div
        const task_el = document.createElement('div');
        task_el.classList.add('task');


        // Content div
        const task_content_el = document.createElement('div');
        task_content_el.classList.add('content');


        // Task input
        const task_input_el = document.createElement('input');
        task_input_el.type = 'text';
        task_input_el.classList.add('text');
        task_input_el.value = task;
        task_input_el.setAttribute('readonly', 'readonly');


        // Append input to content div
        task_content_el.appendChild(task_input_el);


        // Actions div
        const task_actions_el = document.createElement('div');
        task_actions_el.classList.add('actions');


        // Edit button
        const task_edit_el = document.createElement('button');
        task_edit_el.classList.add('edit');
        task_edit_el.innerText = 'Edit';


        // Delete button
        const task_delete_el = document.createElement('button');
        task_delete_el.classList.add('delete');
        task_delete_el.innerText = 'Delete';


        // Append buttons to actions div
        task_actions_el.appendChild(task_edit_el);
        task_actions_el.appendChild(task_delete_el);


        // Append content and actions to main task div
        task_el.appendChild(task_content_el);
        task_el.appendChild(task_actions_el);


        // Append task to task list
        list.appendChild(task_el);


window.addEventListener('load', () => {

    // 1. Select HTML Elements
    const form = document.querySelector("#new-task-form");
    const input = document.querySelector("#new-task-input");
    const list = document.querySelector("#tasks");


    // 2. Form Submit Event
    form.addEventListener('submit', (e) => {

        e.preventDefault();

        const task = input.value.trim();

        if (task === "") {
            alert("Please enter a task!");
            return;
        }


        // 3. Create Task Structure

        // Main task div
        const task_el = document.createElement('div');
        task_el.classList.add('task');


        // Content div
        const task_content_el = document.createElement('div');
        task_content_el.classList.add('content');


        // Task input
        const task_input_el = document.createElement('input');
        task_input_el.type = 'text';
        task_input_el.classList.add('text');
        task_input_el.value = task;
        task_input_el.setAttribute('readonly', 'readonly');


        // Append input to content div
        task_content_el.appendChild(task_input_el);


        // Actions div
        const task_actions_el = document.createElement('div');
        task_actions_el.classList.add('actions');


        // Edit button
        const task_edit_el = document.createElement('button');
        task_edit_el.classList.add('edit');
        task_edit_el.innerText = 'Edit';


        // Delete button
        const task_delete_el = document.createElement('button');
        task_delete_el.classList.add('delete');
        task_delete_el.innerText = 'Delete';


        // Append buttons to actions div
        task_actions_el.appendChild(task_edit_el);
        task_actions_el.appendChild(task_delete_el);


        // Append content and actions to main task div
        task_el.appendChild(task_content_el);
        task_el.appendChild(task_actions_el);


        // Append task to task list
        list.appendChild(task_el);


        // 4. Edit Button Event
        task_edit_el.addEventListener('click', () => {

            if (task_edit_el.innerText === 'Edit') {

                task_edit_el.innerText = 'Save';
                task_input_el.removeAttribute('readonly');
                task_input_el.focus();

            } else {

                if (task_input_el.value.trim() === "") {
                    alert("Task cannot be empty!");
                    task_input_el.focus();
                    return;
                }

                task_edit_el.innerText = 'Edit';
                task_input_el.setAttribute('readonly', 'readonly');

            }

        });

        // 5. Delete Button Event
        task_delete_el.addEventListener('click', () => {

            list.removeChild(task_el);

        });

        // 6. Clear input field
        input.value = '';

    });

});

        
    });

});
