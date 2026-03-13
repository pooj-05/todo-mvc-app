const Controller = {
  editingId: null,

  async init() {
    await Model.init();
    View.renderAll(Model.getPending(), Model.getCompleted());
    this.bindEvents();
  },

  bindEvents() {
    // Add todo
    View.submitBtn.addEventListener('click', () => this.handleAdd());
    View.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.handleAdd();
    });

    // Event delegation for list actions
    View.pendingList.addEventListener('click', (e) => this.handleListClick(e));
    View.completedList.addEventListener('click', (e) => this.handleListClick(e));
  },

  async handleAdd() {
    const title = View.getInputValue();
    if (!title) return;
    await Model.addTodo(title);
    View.clearInput();
    View.renderAll(Model.getPending(), Model.getCompleted());
  },

  async handleListClick(e) {
    const btn = e.target.closest('button');
    if (!btn) return;

    const li = btn.closest('li');
    const id = Number(li.dataset.id);
    const action = btn.dataset.action;

    if (action === 'delete') {
      await Model.deleteTodo(id);
      View.renderAll(Model.getPending(), Model.getCompleted());

    } else if (action === 'move') {
      await Model.toggleTodo(id);
      View.renderAll(Model.getPending(), Model.getCompleted());

    } else if (action === 'edit') {
      if (this.editingId === id) {
        // Save mode
        const input = li.querySelector('.edit-input');
        const newTitle = input.value.trim();
        if (newTitle) {
          const todo = await Model.editTodo(id, newTitle);
          View.setViewMode(li, todo);
        }
        this.editingId = null;
      } else {
        // Enter edit mode
        const todo = Model.todos.find(t => t.id === id);
        View.setEditMode(li, todo);
        this.editingId = id;
      }
    }
  }
};

Controller.init();