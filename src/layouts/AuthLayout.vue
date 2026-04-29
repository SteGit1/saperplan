<template>
  <v-main class="auth-layout">
    <v-container class="fill-height py-10">
      <router-view />
    </v-container>
  </v-main>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  background:
    linear-gradient(135deg, rgba(31, 98, 209, 0.1), rgba(31, 157, 85, 0.08)),
    #eef3fb;
}
</style>
