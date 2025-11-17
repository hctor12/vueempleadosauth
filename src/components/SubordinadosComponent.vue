<script setup>
import Global from "@/Global";
import ServiceEmpleados from "@/services/ServiceEmpleados";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

let empleados = ref([]);
const router = useRouter();
onMounted(() => {
  if (Global.token == "") {
    router.push("/login");
  } else {
    ServiceEmpleados.getSubordinados().then(
      (response) => (empleados.value = response)
    );
  }
});
</script>
<template>
  <div>
    <h1>Subordinados</h1>
    <table class="table table-info" v-if="empleados.length > 0">
      <thead>
        <tr>
          <th>Apellido</th>
          <th>Oficio</th>
          <th>Salario</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="empleado of empleados" :key="empleado">
          <td>{{ empleado.apellido }}</td>
          <td>{{ empleado.oficio }}</td>
          <td>{{ empleado.salario }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
