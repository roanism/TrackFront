<template>
  <v-app>
    <!-- Navigation Drawer -->
    <v-navigation-drawer app v-model="drawer" color="primary" dark>
      <v-list nav dense>
        <v-list-item>
          <v-list-item-title class="text-h6 text-white">Menu</v-list-item-title>
        </v-list-item>

        <v-divider class="my-2" />

        <v-list-item
          link
          @click="selectMenu('attendance')"
          :active="selectedMenu === 'attendance'"
        >
          <v-list-item-icon>
            <v-icon>mdi-calendar-check</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Attendance Monitoring</v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          @click="selectMenu('request')"
          :active="selectedMenu === 'request'"
        >
          <v-list-item-icon>
            <v-icon>mdi-bell</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Notification for Request</v-list-item-title>
        </v-list-item>

        <v-spacer></v-spacer>

        <v-divider class="my-2" />

        <v-list-item link @click="logout">
          <v-list-item-icon>
            <v-icon>mdi-logout</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Logout</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- App Bar -->
    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      <v-toolbar-title>Admin Dashboard - Time Tracking</v-toolbar-title>
    </v-app-bar>

    <!-- Main Content -->
    <v-main>
      <v-container fluid class="pa-6">
        <transition name="fade" mode="out-in">
          <component :is="currentComponent" :key="selectedMenu" />
        </transition>
      </v-container>
    </v-main>

    <!-- Snackbar -->
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="3000" location="bottom right">
      {{ snackbar.message }}
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import AttendanceMonitoring from '@/views/dashboard/AttendanceMonitoring.vue'
import NotificationForRequest from '@/views/dashboard/NotificationForRequest.vue'
import { supabase } from '@/lib/supabase'

const drawer = ref(false)
const selectedMenu = ref('attendance')
const snackbar = ref({ show: false, message: '', color: 'info' })
const requests = ref([])

const componentsMap = {
  attendance: AttendanceMonitoring,
  request: NotificationForRequest,
}
const currentComponent = computed(() => componentsMap[selectedMenu.value])

const router = useRouter()

function selectMenu(menu) {
  selectedMenu.value = menu
}

async function logout() {
  await supabase.auth.signOut()
  localStorage.removeItem('userRole')
  router.push('/')
}

function showSnackbar(msg) {
  snackbar.value = { show: true, message: msg, color: 'info' }
}

let requestListener = null

onMounted(async () => {
  // Auth protection
  const { data: sessionData } = await supabase.auth.getSession()
  if (!sessionData.session) return router.push('/')

  const role = (localStorage.getItem('userRole') || '').toLowerCase()
  if (role !== 'admin') return router.push('/')

  // Fetch initial requests
  const { data: initial, error } = await supabase.from('requests').select('*')
  if (!error) requests.value = initial

  // Subscribe to real-time changes
  requestListener = supabase
    .channel('public:requests')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'requests' }, (payload) => {
      requests.value.unshift(payload.new)
      showSnackbar('📥 New request received!')
    })
    .subscribe()
})

onUnmounted(() => {
  if (requestListener) supabase.removeChannel(requestListener)
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
