<template>
  <div class="container mx-auto p-6 max-w-2xl">
    <!-- Card Container -->
    <div class="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
      <!-- Heading -->
      <h1 class="text-3xl font-extrabold text-blue-700 mb-6">
        {{ isEdit ? 'Edit Todo' : 'Create Todo' }}
      </h1>

      <!-- Form -->
      <form @submit.prevent="submit" class="space-y-5">
        <!-- Title -->
        <div>
          <label class="block text-gray-700 font-medium mb-2">Title</label>
          <input 
            v-model="form.title" 
            type="text" 
            placeholder="Enter a clear and concise title for your task"
            class="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring focus:ring-blue-300 focus:border-blue-500"
            required 
          />
        </div>

        <!-- Description -->
        <div>
          <label class="block text-gray-700 font-medium mb-2">Description</label>
          <textarea 
            v-model="form.description" 
            rows="3"
            class="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring focus:ring-blue-300 focus:border-blue-500"
          ></textarea>
        </div>

        <!-- Status -->
        <div>
          <label class="block text-gray-700 font-medium mb-2">Status</label>
          <select 
            v-model="form.status" 
            class="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring focus:ring-blue-300 focus:border-blue-500"
            required
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <!-- Due Date -->
        <div>
          <label class="block text-gray-700 font-medium mb-2">Due Date</label>
          <input 
            v-model="form.due_date" 
            type="date" 
            class="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring focus:ring-blue-300 focus:border-blue-500"
          />
        </div>

        <!-- Error -->
        <div v-if="error" class="text-red-500 font-medium">
          {{ error }}
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-4">
          <button 
            type="submit" 
            class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow font-semibold"
          >
            💾 Save
          </button>
          <router-link 
            to="/" 
            class="text-blue-600 hover:underline font-medium"
          >
            Cancel
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: { title: '', description: '', status: 'pending', due_date: new Date() },
      error: null,
      isEdit: false,
    };
  },
  mounted() {
    if (this.$route.name === 'todo.edit') {
      this.isEdit = true;
      this.fetchTodo();
    }
  },
  methods: {
    async fetchTodo() {
      try {
        const response = await this.$axios.get(`/todos/${this.$route.params.id}`);
        this.form = response.data;
        if (this.form.due_date) {
          this.form.due_date = this.form.due_date.split('T')[0]; // keep only YYYY-MM-DD
        }
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to load todo';
      }
    },
    async submit() {
      try {
        const url = this.isEdit ? `/todos/${this.$route.params.id}` : '/todos';
        const method = this.isEdit ? 'put' : 'post';
        await this.$axios[method](url, this.form);
        this.$router.push({ name: 'dashboard' });
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to save todo';
      }
    },
  },
};
</script>
