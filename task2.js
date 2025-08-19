 // Contact Form Validation
    document.getElementById('contactForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email.includes('@') || !message) {
        alert("Please fill all fields correctly.");
      } else {
        alert("Message sent successfully!");
        this.reset();
      }
    });

    // To-Do App with Local Storage
    function addTask() {
      const input = document.getElementById('todoInput');
      const task = input.value.trim();
      if (task === "") return;
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.push(task);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      input.value = "";
      renderTasks();
    }

    function renderTasks() {
      const list = document.getElementById("todoList");
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      list.innerHTML = "";
      tasks.forEach((task, index) => {
        list.innerHTML += `<li>${task}<span class="remove" onclick="removeTask(${index})">×</span></li>`;
      });
    }

    function removeTask(index) {
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    }

    // Load tasks on page load
    renderTasks();