<script setup>
import Global from "@/Global";
import ServiceEmpleados from "@/services/ServiceEmpleados";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

let empleado = ref(null);
const router = useRouter();

onMounted(() => {
  if (Global.token == "") {
    router.push("/login");
  } else {
    ServiceEmpleados.getPerfil().then(
      (response) => (empleado.value = response)
    );
  }
});
</script>
<template>
  <div>
    <h1>Perfil del empleado</h1>
    <ul class="list-group" v-if="empleado">
      <li class="list-group-item">Apellido {{ empleado.apellido }}</li>
      <li class="list-group-item">Oficio: {{ empleado.oficio }}</li>
      <li class="list-group-item">Salario: {{ empleado.salario }}</li>
      <li class="list-group-item">Director: {{ empleado.director }}</li>
    </ul>
  </div>
</template>
