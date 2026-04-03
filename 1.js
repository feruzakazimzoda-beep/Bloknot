/**
 * Professional Kanban Board Logic
 * Muallif: Gemini AI
 */

// 1. Dastur holati (State)
let tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];
let currentStatus = 'todo';

// 2. Elementlarni tanlab olish
const modal = document.getElementById('modal');
const taskTitle = document.getElementById('task-title');
const taskDesc = document.getElementById('task-desc');

// 3. Render funksiyasi - Barcha vazifalarni ekranga chiqaradi
function renderBoard() {
    const columns = ['todo', 'inprogress', 'done'];
    
    // Har bir ustunni tozalash
    columns.forEach(status => {
        document.getElementById(status).innerHTML = '';
    });

    // Vazifalarni saralab joylashtirish
    tasks.forEach(task => {
        const taskElement = createTaskElement(task);
        document.getElementById(task.status).appendChild(taskElement);
    });

    updateStats();
    saveToLocalStorage();
}

// 4. Task Elementini yaratish (DOM Manipulation)
function createTaskElement(task) {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.draggable = true;
    card.id = task.id;
    
    // Drag eventlari
    card.ondragstart = (e) => {
        e.dataTransfer.setData('text/plain', task.id);
        card.style.opacity = '0.5';
    };
    
    card.ondragend = () => {
        card.style.opacity = '1';
    };

    card.innerHTML = `
        <h4>${task.title}</h4>
        <p>${task.description}</p>
        <button class="delete-btn" onclick="deleteTask('${task.id}')">O'chirish</button>
    `;

    return card;
}

// 5. Drag & Drop Mantiqi
function allowDrop(e) {
    e.preventDefault();
}

function drop(e) {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    const newStatus = e.currentTarget.getAttribute('data-status');

    // State-ni yangilash
    tasks = tasks.map(t => {
        if (t.id === taskId) {
            return { ...t, status: newStatus };
        }
        return t;
    });

    renderBoard();
}

// 6. Task qo'shish mantiqi
function openModal(status) {
    currentStatus = status;
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
    taskTitle.value = '';
    taskDesc.value = '';
}

function saveTask() {
    if (!taskTitle.value.trim()) return alert("Sarlavha kiriting!");

    const newTask = {
        id: 'task-' + Date.now(), // Unique ID
        title: taskTitle.value,
        description: taskDesc.value,
        status: currentStatus,
        createdAt: new Date()
    };

    tasks.push(newTask);
    renderBoard();
    closeModal();
}

// 7. O'chirish funksiyasi
function deleteTask(id) {
    if (confirm("Ushbu vazifani o'chirmoqchimisiz?")) {
        tasks = tasks.filter(t => t.id !== id);
        renderBoard();
    }
}

// 8. Statistikani yangilash
function updateStats() {
    document.getElementById('total-tasks').innerText = tasks.length;
}

// 9. Ma'lumotlarni saqlash
function saveToLocalStorage() {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
}

// Dasturni birinchi marta yurgizish
renderBoard();

// Modaldan tashqarini bossa yopish
window.onclick = (event) => {
    if (event.target == modal) closeModal();
};