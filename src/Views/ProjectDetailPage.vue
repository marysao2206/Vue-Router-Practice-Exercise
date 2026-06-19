<template>
  <div>
    <h1>Project Detail</h1>

    <p>Project ID: {{ route.params.id }}</p>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>