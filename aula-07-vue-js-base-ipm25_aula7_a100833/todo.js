const app = Vue.createApp({
  data() {
    return {
      todos: [
        'Learn a new course',
        'Read a book',
        'Go to the gym',
        'Go shopping'
      ],
      today: new Date().toLocaleDateString(),
      enteredTodo: ''
    };
  },
  computed: {
    isAddDisabled() {
      return this.enteredTodo.trim() === '';
    }
  },
  methods: {
    deleteTodo(todo)
    {
      this.todos.splice(todo, 1);
    },
    submitTodo(event)
    {
      event.preventDefault();
      if(!this.todos.includes(this.enteredTodo)&& this.enteredTodo.trim() !== '')
      {
        this.todos.push(this.enteredTodo);
        this.enteredTodo = '';
      }
    }
  }
});

app.mount('#app');