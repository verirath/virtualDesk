<template>
  <b-sidebar id="dashboard-add-widget-sidebar" title="Widgets hinzufügen" right shadow bg-variant="secondary" no-header-close :visible="visible">
    <p>
      Widgets can be added by clicking on them. The widget will be added wherever it fits. Widgets can be moved by drag and drop.
    </p>
    <div class="px-3 py-2">
      <b-button variant="info" @click="addNewWidget()">Add Sample Widget</b-button>
    </div>
    <div class="grid-stack-item">
      <div class="custom-grid-stack-item-content">
        <clock></clock>
      </div>
    </div>
    <div class="grid-stack-item">
      <div class="custom-grid-stack-item-content">
        <SearchBarWidget></SearchBarWidget>
      </div>
    </div>
    <template #footer="{ hide }">
      <div class="d-flex bg-dark text-light align-items-center px-3 py-2">
        <b-button size="md" variant="info" @click="$emit('cancel-add-widgets')">Abbrechen</b-button>
        <b-button size="md" variant="info" @click="hide">Speichern</b-button>
      </div>
    </template>
  </b-sidebar>
</template>

<script>
import Clock from "../widgets/clock";
import SearchBarWidget from "../widgets/Search-bar";

export default {
  name: "dashboard-add-widgets-sidepanel",
  components: {SearchBarWidget, Clock},
  props: {
    visible: {
      type: Boolean
    }
  },
  data() {
    return {
      count: 0
    }
  },
  methods: {
    addNewWidget: function () {
      const node = {
        x: Math.round(12 * Math.random()),
        y: Math.round(5 * Math.random()),
        w: Math.round(1 + 3 * Math.random()),
        h: Math.round(1 + 3 * Math.random()),
      };
      node.id = node.content = String("Sample Widget " + this.count++);
      this.$emit('addWidget', node);
    },
  },
}
</script>

<style scoped>

</style>