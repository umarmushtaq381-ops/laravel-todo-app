<template>
  <div class="hacker-background flex items-center justify-center p-4">
    <div class="hacker-login p-8">
      <h1 class="welcome-text">Create an Account</h1>
      <form @submit.prevent="register" class="space-y-6">
        <!-- Name -->
        <div>
          <label for="name" class="label-text">Name</label>
          <input
            v-model="form.name"
            type="text"
            id="name"
            class="input-field"
            placeholder="> Enter your name"
            required
          />
        </div>

        <!-- Email -->
        <div>
          <label for="email" class="label-text">Email Address</label>
          <input
            v-model="form.email"
            type="email"
            id="email"
            class="input-field"
            placeholder="> Enter your email"
            required
          />
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="label-text">Password</label>
          <div class="relative">
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              id="password"
              class="input-field"
              placeholder="> Enter your password"
              required
            />
            <button
              type="button"
              @click="togglePasswordVisibility"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-400"
            >
              {{ showPassword ? "🙈" : "👁️" }}
            </button>
          </div>
        </div>

        <!-- Confirm Password -->
        <div>
          <label for="password_confirmation" class="label-text">Confirm Password</label>
          <div class="relative">
            <input
              v-model="form.password_confirmation"
              :type="showConfirmPassword ? 'text' : 'password'"
              id="password_confirmation"
              class="input-field"
              placeholder="> Confirm your password"
              required
            />
            <button
              type="button"
              @click="toggleConfirmPasswordVisibility"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-400"
            >
              {{ showConfirmPassword ? "🙈" : "👁️" }}
            </button>
          </div>
        </div>

        <!-- Error -->
        <div v-if="error" class="error-box">
          {{ error }}
        </div>

        <!-- Submit -->
        <button type="submit" class="sign-in w-full">
          Register
        </button>
      </form>

      <p class="cs mt-6 text-center">
        Already have an account?
        <router-link to="/login" class="cs-2">Login</router-link>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: { name: '', email: '', password: '', password_confirmation: '' },
      error: null,
      showPassword: false,
      showConfirmPassword: false,
    };
  },
  methods: {
    async register() {
      try {
        const response = await this.$axios.post('/register', this.form);
        localStorage.setItem('token', response.data.token);
        this.$axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        this.$router.push({ name: 'dashboard' });
      } catch (error) {
        this.error = error.response?.data?.message || 'Registration failed';
      }
    },
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
    toggleConfirmPasswordVisibility() {
      this.showConfirmPassword = !this.showConfirmPassword;
    },
  },
};
</script>

<style scoped>
/* Background like programmer terminal */
.hacker-background {
  background: radial-gradient(circle at 20% 20%, #0f2027, #203a43, #2c5364);
  height: 100vh;
  font-family: "Fira Code", monospace;
}

/* Login card styled like terminal window */
.hacker-login {
  background: rgba(10, 10, 10, 0.85);
  border: 1px solid #00ff9d;
  border-radius: 12px;
  padding: 40px;
  width: 420px;
  box-shadow: 0 0 20px rgba(0, 255, 157, 0.3);
  color: #e0ffe8;
}

/* Title */
.welcome-text {
  font-size: 28px;
  text-align: center;
  font-weight: bold;
  color: #00ff9d;
  text-shadow: 0 0 10px #00ff9d;
}

/* Label text */
.label-text {
  display: block;
  margin-bottom: 6px;
  color: #00ff9d;
  font-size: 14px;
}

/* Input fields styled like terminal */
.input-field {
  width: 100%;
  padding: 12px;
  background: #0d1b2a;
  border: 1px solid #00ff9d;
  border-radius: 6px;
  color: #e0ffe8;
  outline: none;
  font-family: "Fira Code", monospace;
  transition: 0.3s;
}
.input-field:focus {
  border-color: #1affd5;
  box-shadow: 0 0 12px #00ff9d;
}

/* Error box */
.error-box {
  background: rgba(255, 0, 0, 0.1);
  color: #ff4c4c;
  padding: 8px;
  border-radius: 6px;
  text-align: center;
  font-size: 14px;
}

/* Button */
.sign-in {
  background: linear-gradient(90deg, #00ff9d, #00c3ff);
  color: black;
  padding: 12px;
  border-radius: 6px;
  font-weight: bold;
  font-family: "Fira Code", monospace;
  transition: 0.3s;
}
.sign-in:hover {
  transform: scale(1.05);
  box-shadow: 0 0 12px #00ff9d;
}

/* Bottom text */
.cs {
  color: #e0ffe8;
  font-size: 14px;
}
.cs-2 {
  color: #00c3ff;
  margin-left: 5px;
  text-decoration: underline;
}
</style>
