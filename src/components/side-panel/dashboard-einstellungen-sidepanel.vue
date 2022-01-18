<template>
  <b-sidebar id="dashboard-sidebar" title="Dashboard-Einstellungen" right shadow bg-variant="secondary" no-header-close :visible="visible">
    <div class="px-3 py-2">
      <b-button variant="info" @click="$emit('open-add-widgets')" style="margin-bottom: 20px">Widget hinzufügen</b-button>
      <br>
      <b-button variant="danger" @click="$emit('reset-dashboard')">Reset Dashboard</b-button>
    </div>
    <br>
    <br>
    <div id="trash" style="padding: 5px; margin-bottom: 15px;" class="text-center">
      <div>
        <b-icon icon="trash" style="font-size: 300%"></b-icon>
      </div>
      <div>
        <span>Drop a Widget here to remove!</span>
      </div>
    </div>
    <template #footer>
      <div class="d-flex bg-dark text-light align-items-center px-3 py-2">
        <b-button size="md" variant="info" @click="$emit('save-current-dashboard')" style="margin-right: 20px">Save Current Dashboard</b-button>
        <b-button size="md" variant="info" @click="$emit('cancel-dashboard-einstellungen')">Close</b-button>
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
#trash {
  background: rgba(255, 0, 0, 0.4);
  height: 150px;
}
</style>