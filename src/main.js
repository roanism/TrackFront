/*import { createApp } from 'vue'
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
*/
// main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Vuetify + Vite transform
import vuetify from './plugins/vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

// VCalendar
import VCalendar from 'v-calendar'
import 'v-calendar/dist/style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)      // this uses Vite transform from vite-plugin-vuetify
app.use(VCalendar)

app.mount('#app')
