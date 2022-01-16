<template>
  <b-sidebar id="clock-edit-widget-sidebar" title="Clock Widget editieren" right shadow bg-variant="secondary" no-header-close :visible="visible">

  </b-sidebar>
</template>

<script>
export default {
  name: "clock-widget-edit-sidepanel",
  props: {
    visible: {
      type: Boolean
    }
  }
}
</script>

<style scoped>

</style>