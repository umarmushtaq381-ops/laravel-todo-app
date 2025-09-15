<template>
  <div class="bg-coding flex items-center justify-center min-h-screen p-6 relative overflow-hidden">
    <!-- Overlay with fake code text -->
    <div class="absolute inset-0 code-overlay"></div>

    <!-- Login Card -->
    <div class="glass-card p-10 w-full max-w-md relative z-10">
      <h1 class="welcome-text">Welcome Back</h1>

      <form @submit.prevent="login" class="space-y-6 mt-6">
        <!-- Email -->
        <div>
          <label for="email" class="label-text">Email Address</label>
          <div class="mt-1 relative">
            <input
              v-model="form.email"
              type="email"
              id="email"
              class="input-field"
              placeholder="Enter your email"
              required
            />
          </div>
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="label-text">Password</label>
          <div class="mt-1 relative">
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              id="password"
              class="input-field"
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              @click="togglePasswordVisibility"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-400"
            >
              <span v-if="showPassword">👁️</span>
              <span v-else>🙈</span>
            </button>
          </div>
        </div>

        <!-- Error -->
        <div v-if="error" class="text-red-500 text-sm text-center bg-red-900/40 p-2 rounded-lg">
          {{ error }}
        </div>

        <!-- Sign In Button -->
        <button
          type="submit"
          class="btn-hacker w-full p-3 rounded-lg hover:scale-105 transition-transform duration-300"
        >
          Sign In
        </button>
      </form>

      <p class="mt-6 text-center text-sm text-gray-300">
        Don't have an account?
        <router-link
          to="/register"
          class="hover:text-green-400 font-semibold transition duration-300 ease-in-out"
        >
          Create an Account
        </router-link>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: { email: "", password: "" },
      error: null,
      showPassword: false,
    };
  },
  methods: {
    async login() {
      try {
        const response = await this.$axios.post("/login", this.form);
        localStorage.setItem("token", response.data.token);
        this.$axios.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${response.data.token}`;
        this.$router.push({ name: "dashboard" });
      } catch (error) {
        this.error = error.response?.data?.message || "Login failed";
      }
    },
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
  },
};
</script>

<style scoped>
/* Programmer Environment Background */
.bg-coding {
  background: #0a0f0d;
  color: #d1d5db;
  position: relative;
}

/* Fake Code Overlay */
.code-overlay {
  font-family: "Fira Code", monospace;
  font-size: 14px;
  line-height: 1.6;
  color: rgba(0, 255, 128, 0.15);
  white-space: pre;
  overflow: hidden;
  animation: scrollCode 25s linear infinite;
  background-image: repeating-linear-gradient(
    to bottom,
    rgba(0, 255, 128, 0.1) 0px,
    rgba(0, 255, 128, 0.1) 1px,
    transparent 1px,
    transparent 20px
  );
}

.code-overlay::before {
  content: "function loginUser(email, password) {\n   if(email && password) {\n      return true;\n   } else {\n      throw new Error('Invalid credentials');\n   }\n}\n\n// TODO: Implement secure login 🔐\nconst user = { role: 'developer', access: 'granted' };\nconsole.log('Welcome back, coder!');";
  position: absolute;
  top: 0;
  left: 20px;
  right: 20px;
  white-space: pre;
}

/* Scrolling effect */
@keyframes scrollCode {
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}

/* Glassmorphism Card */
.glass-card {
  background: rgba(17, 25, 40, 0.85);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 255, 128, 0.2);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 255, 128, 0.1);
}

/* Headings */
.welcome-text {
  font-size: 28px;
  text-align: center;
  font-weight: bold;
  color: #22c55e;
}

/* Labels */
.label-text {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #9ca3af;
  margin-bottom: 4px;
}

/* Inputs */
.input-field {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  background: #111827;
  border: 1px solid #374151;
  color: #f3f4f6;
  outline: none;
  transition: 0.3s;
  font-family: "Fira Code", monospace;
}
.input-field::placeholder {
  color: #6b7280;
}
.input-field:focus {
  border-color: #22c55e;
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.5);
}

/* Hacker Button */
.btn-hacker {
  background: #22c55e;
  color: black;
  font-weight: 700;
  font-family: "Fira Code", monospace;
  transition: all 0.3s;
}
.btn-hacker:hover {
  background: #16a34a;
}
</style>
