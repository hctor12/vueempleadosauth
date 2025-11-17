import Global from "@/Global";
import axios from "axios";

export default {
  login(login) {
    return new Promise(function (resolve) {
      let request = "auth/login";
      let url = Global.urlApi + request;
      let header = { "Content-type": "application/json" };
      axios
        .post(url, login, { header })
        .then((response) => resolve(response.data));
    });
  },

  getPerfil() {
    return new Promise(function (resolve) {
      let request = "api/empleados/perfilempleado";
      let url = Global.urlApi + request;
      let headers = { Authorization: `Bearer ${Global.token}` };
      axios.get(url, { headers }).then((response) => resolve(response.data));
    });
  },

  getSubordinados() {
    return new Promise(function (resolve) {
      let request = "api/empleados/subordinados";
      let url = Global.urlApi + request;
      let headers = { Authorization: `Bearer ${Global.token}` };
      axios.get(url, { headers }).then((response) => resolve(response.data));
    });
  },
};
