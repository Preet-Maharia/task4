const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.textContent = taskText;
  li.onclick = () => {
    li.remove();
    saveTasks();
  };

  taskList.appendChild(li);
  taskInput.value = '';
  saveTasks();
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#taskList li').forEach(li => {
    tasks.push(li.textContent);
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem('tasks') || '[]');
  saved.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task;
    li.onclick = () => {
      li.remove();
      saveTasks();
    };
    taskList.appendChild(li);
  });
}

const products = [
  { name: "Laptop", price: 800, category: "electronics" },
  { name: "Shirt", price: 25, category: "clothing" },
  { name: "Headphones", price: 100, category: "electronics" },
  { name: "Jeans", price: 40, category: "clothing" }
];

let filteredProducts = [...products];

function displayProducts(list) {
  const container = document.getElementById("productList");
  container.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `<h3>${p.name}</h3><p>₹${p.price}</p>`;
    container.appendChild(div);
  });
}

function filterProducts() {
  const category = document.getElementById("filter").value;
  filteredProducts = category === "all" ? [...products] : products.filter(p => p.category === category);
  sortProducts(); 
}

function sortProducts() {
  const order = document.getElementById("sort").value;
  let sorted = [...filteredProducts];

  if (order === "asc") sorted.sort((a, b) => a.price - b.price);
  else if (order === "desc") sorted.sort((a, b) => b.price - a.price);

  displayProducts(sorted);
}

window.onload = () => {
  loadTasks();
  filterProducts(); 
};
