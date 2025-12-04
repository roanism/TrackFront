import { createRouter, createWebHashHistory } from "vue-router";
import LoginView from "@/views/auth/LoginView.vue";
import RegisterView from "@/views/auth/RegisterView.vue";
import { useAuth } from "@/composables/useAuth";

// Import your components
import AdminDashboardView from "@/views/dashboard/AdminDashboardView.vue";
import StudentDashboardView from "@/views/dashboard/StudentDashboardView.vue";

const routes = [
  { path: "/", name: "home", component: LoginView },
  { path: "/register", name: "register", component: RegisterView },

  {
    path: "/admin-dashboard",
    name: "admin-dashboard",
    component: AdminDashboardView,
    meta: { requiresAuth: true, role: "Admin" },
  },

  {
    path: "/student-dashboard",
    name: "student-dashboard",
    component: StudentDashboardView,
    meta: { requiresAuth: true, role: "Student" },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

// ===========================================
// 🔥 ROLE-BASED AUTH NAVIGATION GUARD (WORKING)
// ===========================================
const { user, getMe } = useAuth();

router.beforeEach(async (to, from, next) => {
  // If we have a token but no user loaded → fetch user
  if (!user.value && localStorage.getItem("token")) {
    try {
      await getMe();
    } catch (err) {
      localStorage.removeItem("token");
      return next("/");
    }
  }

  const isLoggedIn = !!localStorage.getItem("token");

  // Route requires authentication
  if (to.meta.requiresAuth && !isLoggedIn) {
    return next("/");
  }

  // Role check
  if (to.meta.role && user.value?.role !== to.meta.role) {
    return next("/"); // redirect to login or forbidden page
  }

  next();
});

export default router;
