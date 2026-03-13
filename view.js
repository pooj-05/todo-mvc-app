function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

const View = {
  pendingList: document.getElementById('pending-list'),
  completedList: document.getElementById('completed-list'),
  input: document.getElementById('todo-input'),
  submitBtn: document.getElementById('submit-btn'),

  renderAll(pending, completed) {
    this.pendingList.innerHTML = '';
    this.completedList.innerHTML = '';

    const sortedPending = [...pending].sort((a, b) =>
      a.todo.toLowerCase().localeCompare(b.todo.toLowerCase())
    );
    const sortedCompleted = [...completed].sort((a, b) =>
      a.todo.toLowerCase().localeCompare(b.todo.toLowerCase())
    );

    if (sortedPending.length === 0) {
      this.pendingList.innerHTML = '<p class="empty-msg">✨ No pending tasks!</p>';
    } else {
      sortedPending.forEach(todo => this.pendingList.appendChild(this.createItem(todo)));
    }

    if (sortedCompleted.length === 0) {
      this.completedList.innerHTML = '<p class="empty-msg">No completed tasks yet</p>';
    } else {
      sortedCompleted.forEach(todo => this.completedList.appendChild(this.createItem(todo)));
    }
  },

  createItem(todo) {
    const li = document.createElement('li');
    li.dataset.id = todo.id;

    if (todo.completed) {
      li.innerHTML = `
        <div class="btn-group">
          <button class="move-btn" data-action="move" title="Move back to pending">↺</button>
        </div>
        <div class="todo-title">
          <span class="title-text">${capitalize(todo.todo)}</span>
        </div>
        <div class="btn-group">
          <button class="edit-btn" data-action="edit" title="Edit task">✎</button>
          <button class="delete-btn" data-action="delete" title="Delete task">✕</button>
        </div>
      `;
    } else {
      li.innerHTML = `
        <div class="todo-title">
          <span class="title-text">${capitalize(todo.todo)}</span>
        </div>
        <div class="btn-group">
          <button class="edit-btn" data-action="edit" title="Edit task">✎</button>
          <button class="delete-btn" data-action="delete" title="Delete task">✕</button>
          <button class="move-btn" data-action="move" title="Mark as done">✔</button>
        </div>
      `;
    }

    return li;
  },

  setEditMode(li, todo) {
    const titleDiv = li.querySelector('.todo-title');
    titleDiv.innerHTML = `<input type="text" class="edit-input" value="${todo.todo}" />`;
    li.querySelector('.edit-btn').textContent = '✓';
  },

  setViewMode(li, todo) {
    const titleDiv = li.querySelector('.todo-title');
    titleDiv.innerHTML = `<span class="title-text">${capitalize(todo.todo)}</span>`;
    li.querySelector('.edit-btn').textContent = '✎';
  },

  getInputValue() {
    return this.input.value.trim();
  },

  clearInput() {
    this.input.value = '';
  }
};