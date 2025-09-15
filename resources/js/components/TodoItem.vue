<template>
  <tr class="border-b hover:bg-gray-50">
    <td class="px-4 py-2 font-semibold">{{ todo.title }}</td>
    <td class="px-4 py-2 text-gray-600">
      {{ todo.description || '-' }}
    </td>
    <td class="px-4 py-2">
      <span
        :class="{
          'px-2 py-1 rounded text-white text-xs': true,
          'bg-yellow-500': todo.status === 'pending',
          'bg-blue-500': todo.status === 'in-progress',
          'bg-green-500': todo.status === 'completed',
        }"
      >
        {{ todo.status }}
      </span>
    </td>
    <td class="px-4 py-2 text-sm">
      {{ todo.due_date ? new Date(todo.due_date).toLocaleDateString() : '-' }}
    </td>
    <td class="px-4 py-2 text-center space-x-3">
      <router-link
        :to="{ name: 'todo.edit', params: { id: todo.id } }"
        class="text-blue-500 hover:underline"
      >
        Edit
      </router-link>
      <button
        @click="$emit('delete', todo.id)"
        class="text-red-500 hover:underline"
      >
        Delete
      </button>

      <!-- ✅ Mark as Complete Button -->
      <button
        v-if="todo.status !== 'completed'"
        @click="markAsComplete"
        class="text-green-600 hover:underline"
      >
        Mark as Complete
      </button>
    </td>
  </tr>
</template>

<script>
export default {
  props: {
    todo: {
      type: Object,
      required: true,
    },
  },
  methods: {
    async markAsComplete() {
      try {
        await this.$axios.put(`/todos/${this.todo.id}`, {
          ...this.todo,
          status: "completed",
        });
        this.$emit("update"); // tell parent to refresh todos
      } catch (error) {
        console.error("Failed to mark as complete:", error);
      }
    },
  },
};
</script>
