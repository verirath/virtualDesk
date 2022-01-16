<template>
  <div class="grid-stack-item">
    <div class="custom-grid-stack-item-content">
      <b-textarea class="stickyNote" :value="input" :style="dynamicBG">

      </b-textarea>
    </div>
  </div>
</template>

<script>
export default {
  name: "stickyNote",
  props: {
    input: {
      type: String
    },
    dynamicBG: {
      type: String
    }
  }
}
</script>

<style scoped>
  .stickyNote{
    width: 200px;
    height: 150px;
    resize: none;
    opacity: .8;
  }
</style>