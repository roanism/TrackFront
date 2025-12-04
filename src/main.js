import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'  // ONLY instance
import VCalendar from 'v-calendar'
import 'v-calendar/dist/style.css'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)    // <- must use the single instance from plugin
app.use(VCalendar)  // <- VCalendar plugin

app.mount('#app')
