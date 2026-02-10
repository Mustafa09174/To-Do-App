document.addEventListener('DOMContentLoaded', function() {
    const inputBox = document.getElementById('input-box');
    const addBtn = document.getElementById('add-btn');
    const listContainer = document.getElementById('list-container');
    const emptyMessage = document.createElement('div');
    
    emptyMessage.className = 'empty-message';
    emptyMessage.textContent = 'No tasks yet. Add a task to get started!';
    listContainer.parentNode.insertBefore(emptyMessage, listContainer.nextSibling);
    
    loadTasks();
    
    addBtn.addEventListener('click', addTask);
    
    inputBox.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    function addTask() {
        const taskText = inputBox.value.trim();
        
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }
        
        const li = document.createElement('li');
        li.innerHTML = `
            ${taskText}
            <span class="delete-btn"><i class="fa-solid fa-trash"></i></span>
        `;
        
        li.addEventListener('click', function(e) {
            if (e.target.classList.contains('delete-btn') || 
                e.target.classList.contains('fa-trash')) {
                return;
            }
            this.classList.toggle('checked');
            saveTasks();
        });
        
        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', function(e) {
            e.stopPropagation(); 
            li.remove();
            saveTasks();
            checkEmptyList();
        });
        
        listContainer.appendChild(li);
        inputBox.value = '';
        saveTasks();
        checkEmptyList();
    }
    
    function saveTasks() {
        const tasks = [];
        const listItems = listContainer.querySelectorAll('li');
        
        listItems.forEach(item => {
            const task = {
                text: item.childNodes[0].textContent.trim(),
                completed: item.classList.contains('checked')
            };
            tasks.push(task);
        });
        
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    function loadTasks() {
        const savedTasks = localStorage.getItem('tasks');
        
        if (savedTasks) {
            const tasks = JSON.parse(savedTasks);
            
            tasks.forEach(task => {
                const li = document.createElement('li');
                if (task.completed) {
                    li.classList.add('checked');
                }
                
                li.innerHTML = `
                    ${task.text}
                    <span class="delete-btn"><i class="fa-solid fa-trash"></i></span>
                `;
                
                li.addEventListener('click', function(e) {
                    if (e.target.classList.contains('delete-btn') || 
                        e.target.classList.contains('fa-trash')) {
                        return;
                    }
                    this.classList.toggle('checked');
                    saveTasks();
                });
                
                const deleteBtn = li.querySelector('.delete-btn');
                deleteBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    li.remove();
                    saveTasks();
                    checkEmptyList();
                });
                
                listContainer.appendChild(li);
            });
        }
        
        checkEmptyList();
    }
    
    function checkEmptyList() {
        const listItems = listContainer.querySelectorAll('li');
        const emptyMessage = document.querySelector('.empty-message');
        
        if (listItems.length === 0) {
            emptyMessage.style.display = 'block';
        } else {
            emptyMessage.style.display = 'none';
        }
    }
    
    checkEmptyList();
});