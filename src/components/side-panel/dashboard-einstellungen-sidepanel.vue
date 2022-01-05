<template>
  <b-sidebar id="dashboard-sidebar" title="Dashboard-Einstellungen" right shadow bg-variant="secondary" no-header-close :visible="visible">
    <div class="px-3 py-2">
      <b-button variant="info" @click="$emit('open-add-widgets')">Widget hinzufügen</b-button>
    </div>
    <template #footer="{ hide }">
      <div class="d-flex bg-dark text-light align-items-center px-3 py-2">
        <b-button size="md" variant="info" @click="$emit('cancel-dashboard-einstellungen')">Abbrechen</b-button>
        <b-button size="md" variant="info" @click="hide">Speichern</b-button>
      </div>
    </template>
  </b-sidebar>
</template>

<script>
export default {
  name: "dashboard-einstellungen-sidepanel",
  props: {
    visible: {
      type: Boolean
    }
  }

}
</script>

<style scoped>

</style>