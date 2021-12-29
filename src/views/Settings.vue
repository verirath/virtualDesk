<template>
  <div class="settings">
    <h1>This is the settings page</h1>
    <input type="color" v-model="bgColor">
  </div>
</template>

<script>
export default {
  data() {
    return {
      bgColor: null
    }
  },
  components: {
  },
}
</script>