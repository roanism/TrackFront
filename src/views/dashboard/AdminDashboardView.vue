<template>
  <v-app>
    <!-- Drawer -->
    <v-navigation-drawer v-model="drawer">
      <v-list>
        <v-list-item>
          <v-list-item-title class="text-h6">Menu</v-list-item-title>
        </v-list-item>

        <v-divider class="my-2" />

        <!-- Attendance -->
        <v-list-item @click="selectMenu('attendance')" :active="selectedMenu === 'attendance'">
          <v-list-item-title>
            <v-icon class="mr-2">mdi-calendar-check</v-icon>
            Attendance Monitoring
          </v-list-item-title>
        </v-list-item>

        <!-- Service Requests -->
        <v-list-item @click="selectMenu('request')" :active="selectedMenu === 'request'">
          <v-list-item-title>
            <v-icon class="mr-2">mdi-bell</v-icon>
            Service Requests
          </v-list-item-title>
        </v-list-item>

        <v-divider class="my-2" />

        <!-- Logout -->
        <v-list-item @click="logout">
          <v-list-item-title>
            <v-icon class="mr-2">mdi-logout</v-icon>
            Logout
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Top Bar -->
    <v-app-bar color="primary" dark>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title>Admin Dashboard - Time Tracking</v-toolbar-title>
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <v-container fluid class="pa-6">
        <transition name="fade" mode="out-in">
          <component :is="currentComponent" :key="selectedMenu" :requests="requests" />
        </transition>
      </v-container>
    </v-main>

    <!-- Snackbar -->
    <v-snackbar v-model="snackbar.show" color="info" timeout="3000">
      {{ snackbar.message }}
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

import AttendanceMonitoring from '@/views/dashboard/AttendanceMonitoring.vue'
import NotificationForRequest from '@/views/dashboard/NotificationForRequest.vue'

// UI states
const drawer = ref(false)
const selectedMenu = ref('attendance')

// admin service request list
const requests = ref([])

const snackbar = ref({ show: false, message: '' })

const router = useRouter()

// Component map
const componentsMap = {
  attendance: AttendanceMonitoring,
  request: NotificationForRequest
}

const currentComponent = computed(() => componentsMap[selectedMenu.value])

// Switch tabs
function selectMenu(menu) {
  selectedMenu.value = menu
}

// Logout
async function logout() {
  try {
    await axios.post('/api/logout', {}, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
  } catch (e) {
    console.error(e)
  }

  localStorage.removeItem('token')
  localStorage.removeItem('userRole')
  router.push('/')
}

// Fetch Service Requests from Laravel
async function loadServiceRequests() {
  try {
    const token = localStorage.getItem('token')

    const { data } = await axios.get('/api/service-requests', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    requests.value = data
  } catch (error) {
    console.error("❌ Error loading service-requests:", error)
    showSnackbar("Failed to load requests.")
  }
}

// Snackbar helper
function showSnackbar(msg) {
  snackbar.value = { show: true, message: msg }
}

// On mount — ensure admin role & load requests
onMounted(() => {
  const role = (localStorage.getItem('userRole') || '').toLowerCase()

  if (role !== 'admin') {
    router.push('/')
    return
  }

  loadServiceRequests()
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity .3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
