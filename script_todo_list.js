document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "esen_tp_todos_v1";

  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const errorEl = document.getElementById("todo-error");
  const listEl = document.getElementById("todo-list");
  const countEl = document.getElementById("remaining-count");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const clearCompletedBtn = document.getElementById("clear-completed");

  let currentFilter = "all";
  let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  const saveTodos = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  };

  const updateRemaining = () => {
    const activeCount = todos.filter((t) => !t.completed).length;
    countEl.textContent = `${activeCount} tâche${activeCount > 1 ? "s" : ""} restante${activeCount > 1 ? "s" : ""}`;
  };

  const renderTodos = () => {
    listEl.innerHTML = "";

    const filtered = todos.filter((todo) => {
      if (currentFilter === "active") return !todo.completed;
      if (currentFilter === "completed") return todo.completed;
      return true;
    });

    if (filtered.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "empty-state";
      emptyItem.textContent = "Aucune tâche à afficher.";
      listEl.appendChild(emptyItem);
    } else {
      filtered.forEach((todo) => {
        const li = document.createElement("li");
        li.className = `todo-item${todo.completed ? " completed" : ""}`;

        const left = document.createElement("div");
        left.className = "todo-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.setAttribute("aria-label", `Marquer "${todo.text}" comme terminée`);
        checkbox.addEventListener("change", () => {
          todo.completed = checkbox.checked;
          saveTodos();
          renderTodos();
        });

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = todo.text;

        left.append(checkbox, span);

        const actions = document.createElement("div");
        actions.className = "todo-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn-edit";
        editBtn.textContent = "Modifier";
        editBtn.addEventListener("click", () => {
          const updated = prompt("Modifier la tâche :", todo.text);
          if (updated !== null && updated.trim() !== "") {
            todo.text = updated.trim();
            saveTodos();
            renderTodos();
          }
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-delete";
        delBtn.textContent = "Supprimer";
        delBtn.addEventListener("click", () => {
          todos = todos.filter((t) => t.id !== todo.id);
          saveTodos();
          renderTodos();
        });

        actions.append(editBtn, delBtn);
        li.append(left, actions);
        listEl.appendChild(li);
      });
    }

    updateRemaining();
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();

    if (!text) {
      errorEl.textContent = "Veuillez saisir une tâche avant d'ajouter.";
      return;
    }

    errorEl.textContent = "";
    todos.unshift({
      id: Date.now(),
      text,
      completed: false,
    });
    input.value = "";
    saveTodos();
    renderTodos();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderTodos();
    });
  });

  clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter((t) => !t.completed);
    saveTodos();
    renderTodos();
  });

  renderTodos();
});
