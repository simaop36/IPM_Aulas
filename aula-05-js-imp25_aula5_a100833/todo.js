const todos = [
  { task: 'Learn a new course', time: '10:00' },
  { task: 'Read a book', time: '11:00' },
  { task: 'Go to the gym', time: '12:00' },
  { task: 'Go shopping', time: '13:00' }
];

/* Ex. 1: Add a event listener that triggers when the DOM is loaded here */
document.addEventListener('DOMContentLoaded', function() {
  const listDateElement = document.getElementById('list-date');
  const today = new Date();
  const formattedDate = today.toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  listDateElement.textContent = formattedDate;
  renderTodoList();
});

/* Ex. 2: Complete todo rendering */
function renderTodoList() {
  const todoListElement = document.getElementById('todo-list');
  removeAllChildNodes(todoListElement); // Remove todos os elementos existentes

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-list-item';

    const p = document.createElement('p');
    p.textContent = `${todo.task} - ${todo.time}`;

    const button = document.createElement('button');
    button.textContent = 'Delete';
    button.addEventListener('click', removeTodoItem);

    li.appendChild(p);
    li.appendChild(button);
    todoListElement.appendChild(li);
  });
}

/* Ex. 3: Add a event listener to element 'todo-form' */
document.getElementById('todo-form').addEventListener('submit', function(event) {
  event.preventDefault(); // Previne o comportamento padrão de submissão do formulário

  const taskInput = document.getElementById('task-input');
  const newTask = taskInput.value.trim(); // Remove espaços em branco no início e no fim

  if (newTask === '') {
    alert('A tarefa não pode estar vazia.');
    return;
  }

  if (todos.some(todo => todo.task === newTask)) {
    alert('A tarefa já existe na lista.');
    return;
  }

  const now = new Date();
  const time = now.toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit'
  });

  todos.push({ task: newTask, time: time }); // Adiciona a nova tarefa ao array de ToDos
  console.log(todos); // Imprime o array de ToDos na consola

  renderTodoList(); // Re-renderiza a lista de ToDos

  taskInput.value = ''; // Limpa o campo de entrada de texto
});

/* Ex. 4: complete function to remove all child nodes */
// arg parent is the node to clean
function removeAllChildNodes(parent) {
  while (parent.firstChild) {
    parent.removeChild(parent.firstChild);
  }
}

/* Ex. 5 and 6: complete delete button click logic */
// arg event is the triggered event (with event you can get the element clicked).
function removeTodoItem(event) {
  const item = event.target.parentElement;
  const todoText = item.querySelector('p').textContent.split(' - ')[0];
  const index = todos.findIndex(todo => todo.task === todoText);
  if (index > -1) {
    todos.splice(index, 1);
  }
  renderTodoList(); // Re-renderiza a lista de ToDos
}