<script setup></script>
<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">
        <img src="assets/images/deadpool3.jpg" style="width: 60px" />
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <router-link to="/" class="nav-link active"> Home </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/perfil" class="nav-link"> Perfil </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/subordinados" class="nav-link">
              Subordinados
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/login" class="nav-link"> Login </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
