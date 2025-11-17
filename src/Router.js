import { createRouter, createWebHistory } from "vue-router";
import HomeComponent from "./components/HomeComponent.vue";
import LoginComponent from "./components/LoginComponent.vue";
import PerfilComponent from "./components/PerfilComponent.vue";
import SubordinadosComponent from "./components/SubordinadosComponent.vue";

const rutas = [
  { path: "/", component: HomeComponent },
  { path: "/perfil", component: PerfilComponent },
  { path: "/subordinados", component: SubordinadosComponent },
  { path: "/login", component: LoginComponent },
];

const router = createRouter({
  history: createWebHistory(),
  routes: rutas,
});

export default router;
