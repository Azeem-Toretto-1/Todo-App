let todos = [];
// Selecting Elements
const todoInput = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");
const totalTodos = document.querySelector("#totalTodos");

let saveTodos = () => {
  localStorage.setItem("todo", JSON.stringify(todos));
};

let getTodos = () => {
  const saveTodos = localStorage.getItem("todo");

  if (saveTodos) {
    todos = JSON.parse(saveTodos);
  }
};

// Adding Todos
let addTodo = () => {
  const todoText = todoInput.value.trim();

  if (todoText === "") {
    return alert("Please Enter a task");
  }
  todos.push(todoText);
  saveTodos();
  todoInput.value = "";

  renderTodo();
};
// Deleting Todos
let deleteTodo = (index) => {
  todos.splice(index, 1);
  saveTodos();
  renderTodo();
};

// Rendering Todos
let renderTodo = () => {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    todoList.innerHTML = `
    <div class="empty-state">No task yet, create your first Task</div>
    `;

    return (totalTodos.textContent = "Total tasks : 0");
  }
  todos.forEach((todos, index) => {
    const todoItem = document.createElement("div");
    todoItem.className = "todo-item";

    todoItem.innerHTML = `
    <span>${todos}</span>
    <button class="delete-btn" data-index=${index}>Delete Todo</button>
    `;

    todoList.append(todoItem);
  });

  totalTodos.textContent = `Total Task Remaining : ${todos.length}`;
};

addBtn.addEventListener("click", addTodo);

// Enter To Add Todo Logic
todoInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});

todoList.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const index = Number(e.target.dataset.index);
    deleteTodo(index);
  }
});

getTodos();
renderTodo();
