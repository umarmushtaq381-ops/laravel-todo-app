<template>
  <div class="container mx-auto p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-3xl font-extrabold text-blue-700">📋 Todo Dashboard</h1>
      <button 
        @click="logout" 
        class="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg shadow">
        {{ isLoggingOut ? 'Logging out...' : 'Logout' }}
      </button>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-4 mb-6">
      <router-link 
        to="/todos/create" 
        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow">
        + Create Todo
      </router-link>
      
      <!-- Search -->
      <div class="flex-1">
        <input 
          v-model="filters.search"
          @keyup.enter="fetchTodos"
          type="text" 
          placeholder="🔍 Search todos by name..." 
          class="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring focus:ring-blue-300"
        />
      </div>

      <!-- Filter -->
      <div>
        <select 
          v-model="filters.status" 
          @change="fetchTodos" 
          class="px-4 py-2 border rounded-lg shadow-sm bg-white focus:ring focus:ring-blue-300">
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>

    <!-- Todo List -->
    <div v-if="todos.length === 0" class="text-center text-gray-500">No Todos Yet</div>
    <TodoList 
      v-else
      :todos="todos" 
      @delete="deleteTodo" 
      @update="fetchTodos" 
    />

    <!-- Pagination -->
    <div class="flex justify-center gap-4 mt-6">
      <button 
        v-if="meta.prev_page_url" 
        @click="fetchTodos(meta.current_page - 1)" 
        class="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
        ⬅ Previous
      </button>
      <button 
        v-if="meta.next_page_url" 
        @click="fetchTodos(meta.current_page + 1)" 
        class="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200">
        Next ➡
      </button>
    </div>
  </div>
</template>

<script>
import TodoList from './TodoList.vue';

export default {
  components: { TodoList },
  data() {
    return {
      todos: [],
      filters: { 
        status: '', 
        search: '',
        due_date: ''
      },
      meta: {},
      isLoggingOut: false,
    };
  },
  mounted() {
    this.fetchTodos();
  },
  methods: {
    async fetchTodos(page = 1) {
      try {
        const params = { page };
        if (this.filters.status) params.status = this.filters.status;
        if (this.filters.due_date) params.due_date = this.filters.due_date;
        if (this.filters.search) params.search = this.filters.search;

        const response = await this.$axios.get('/todos', { params });
        this.todos = response.data.data;
        this.meta = response.data.meta ?? {};
      } catch (error) {
        console.error('Failed to fetch todos:', error);
      }
    },
    async deleteTodo(id) {
      if (confirm('Are you sure you want to delete this todo?')) {
        try {
          await this.$axios.delete(`/todos/${id}`);
          this.fetchTodos(this.meta.current_page);
        } catch (error) {
          console.error('Failed to delete todo:', error);
        }
      }
    },
    async logout() {
      try {
        this.isLoggingOut = true;
        await this.$axios.post('/logout');
        localStorage.removeItem('token');
        delete this.$axios.defaults.headers.common['Authorization'];
        this.$router.push({ name: 'login' });
      } catch (error) {
        console.error('Logout failed:', error);
      } finally {
        this.isLoggingOut = false;
      }
    },
  },
};
</script>
