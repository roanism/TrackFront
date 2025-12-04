<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { emailRules, passwordRules } from '@/validators/loginValidators'

const router = useRouter()
const theme = ref('light')
const form = ref(null)

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const loading = ref(false)

const { login, user } = useAuth()

// Toggle dark/light theme
function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

// Form submission
async function onSubmit() {
  errorMessage.value = ''
  loading.value = true

  try {
    console.log('➡️ Attempting login...')

    // Call Laravel backend login
    await login(email.value, password.value)

    // Debug: what does user.value contain?
    console.log('✅ Logged in user:', user.value)

    if (!user.value) {
      throw new Error('Failed to fetch user data.')
    }

    // Debug: check role
    console.log('📌 Role received from backend:', user.value.role)

    // Save role in localStorage
    localStorage.setItem('userRole', user.value.role)

    // Redirect based on role (case-insensitive)
    const role = (user.value.role || '').toLowerCase()

    if (role === 'admin') {
      console.log('➡️ Redirecting to /admin-dashboard')
      router.push('/admin-dashboard')
    } else if (role === 'student') {
      console.log('➡️ Redirecting to /student-dashboard')
      router.push('/student-dashboard')
    } else {
      console.warn('⚠️ Unknown role, redirecting to login')
      router.push('/')
    }
  } catch (err) {
    console.error('❌ Login error:', err)

    if (err === 'Unauthenticated' || err === 'Invalid credentials') {
      errorMessage.value = 'Invalid email or password.'
    } else {
      errorMessage.value = err?.message || 'Unexpected error.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-app :theme="theme">
    <!-- App Bar -->
    <v-app-bar class="px-3" color="#4B5320">
      <v-spacer></v-spacer>
      <v-btn
        :icon="theme === 'light' ? 'mdi-weather-sunny' : 'mdi-weather-night'"
        text
        @click="toggleTheme"
      ></v-btn>
    </v-app-bar>

    <!-- Main content -->
    <v-main>
      <v-container>
        <v-row class="justify-center">
          <v-col cols="12" md="6" class="mx-auto pt-10">
            <v-card class="mx-auto" elevation="12" color="#4B5320">
              <!-- Logo -->
              <v-img
                src="/images/finalLogo.png"
                alt="Logo"
                height="120"
                class="mt-4 mx-auto"
                style="max-width: 150px;"
                contain
              ></v-img>

              <!-- Title -->
              <div class="text-center">
                <span class="font-weight-black">TIME TRACKING</span>
              </div>

              <!-- Form -->
              <v-card-text class="bg-surface-light pt-4">
                <v-form ref="form" fast-fail @submit.prevent="onSubmit">
                  <v-text-field
                    v-model="email"
                    label="Email"
                    variant="outlined"
                    :rules="emailRules"
                  ></v-text-field>

                  <v-text-field
                    v-model="password"
                    label="Password"
                    type="password"
                    variant="outlined"
                    :rules="passwordRules"
                  ></v-text-field>

                  <v-btn
                    class="mt-2"
                    color="#4B5320"
                    type="submit"
                    prepend-icon="mdi-account"
                    block
                    :loading="loading"
                    :disabled="loading"
                  >
                    Log In
                  </v-btn>
                </v-form>

                <!-- Error message -->
                <v-alert
                  v-if="errorMessage"
                  type="error"
                  dismissible
                  class="mt-4"
                >
                  {{ errorMessage }}
                </v-alert>

                <v-divider class="my-5"></v-divider>

                <h5 class="text-center">
                  Don't have an account?
                  <RouterLink to="/register"> Click here to Register</RouterLink>
                </h5>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Footer -->
    <v-footer color="#4B5320" border app>2024 - TimeTracking</v-footer>
  </v-app>
</template>
