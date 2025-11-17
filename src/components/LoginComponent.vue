<script setup>
import Global from "@/Global";
import ServiceEmpleados from "@/services/ServiceEmpleados";
import { ref } from "vue";

let login = ref({
  userName: "",
  password: "",
});
let respuesta = ref("");

const hacerLogin = () => {
  ServiceEmpleados.login(login.value).then((response) => {
    respuesta.value = response.response;
    Global.token = response.response;
    console.log(response.response);
    // localStorage.setItem("token", response.response);
  });
};
</script>
<template>
  <div>
    <form style="width: 500px; margin: 0 auto">
      <label>User</label>
      <input
        type="text"
        name="cajausuario"
        class="form-control"
        v-model="login.userName"
      />
      <label>Password</label>
      <input
        type="text"
        name="cajapassword"
        class="form-control"
        v-model="login.password"
      />
      <button class="btn btn-outline-info" v-on:click.prevent="hacerLogin()">
        Log In
      </button>
    </form>
    <h1 :v-if="respuesta != ''">{{ respuesta }}</h1>
  </div>
</template>
