const Model = {
  todos: [],

  async init() {
    const saved = localStorage.getItem('todos');
    if (saved) {
      this.todos = JSON.parse(saved);
    } else {
      await this.fetchTodos();
    }
  },

  async fetchTodos() {
    const res = await fetch('https://dummyjson.com/todos?limit=10');
    const data = await res.json();
    this.todos = data.todos;
    this.saveLocal();
  },

  saveLocal() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  },

  async addTodo(title) {
    const res = await fetch('https://dummyjson.com/todos/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ todo: title, completed: false, userId: 1 })
    });
    const data = await res.json();
    data.id = Date.now();
    this.todos.unshift(data);
    this.saveLocal();
    return data;
  },

  async deleteTodo(id) {
    await fetch(`https://dummyjson.com/todos/${id}`, { method: 'DELETE' });
    this.todos = this.todos.filter(t => t.id !== id);
    this.saveLocal();
  },

  async toggleTodo(id) {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) return;
    await fetch(`https://dummyjson.com/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !todo.completed })
    });
    todo.completed = !todo.completed;
    this.saveLocal();
    return todo;
  },

  async editTodo(id, newTitle) {
    await fetch(`https://dummyjson.com/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ todo: newTitle })
    });
    const todo = this.todos.find(t => t.id === id);
    if (todo) todo.todo = newTitle;
    this.saveLocal();
    return todo;
  },

  getPending() {
    return this.todos.filter(t => !t.completed);
  },

  getCompleted() {
    return this.todos.filter(t => t.completed);
  }
};