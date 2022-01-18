<template>
  <b-sidebar id="calendar-edit-widget-sidebar" title="Configure the Calendar widget" right shadow bg-variant="secondary" no-header-close :visible="visible">
    <br>
    <p>Select the display mode of the calendar:</p>
    <b-form-select v-model="viewType" :options="options"></b-form-select>

    <template #footer>
      <div class="d-flex bg-dark text-light align-items-center px-3 py-2">
        <b-btn variant="outline-info" @click="addCalendarWidget()">
          <b-icon icon="check-square-fill" variant="warning" class="widgetIcons"></b-icon>
          Add to Dashboard
        </b-btn>
        <b-btn variant="outline-info" @click="closeCalendarWidgetConfig()">
          <b-icon icon="arrow-left-square-fill" variant="warning" class="widgetIcons"></b-icon>
          Back
        </b-btn>
      </div>
    </template>
  </b-sidebar>
</template>

<script>
export default {
  name: "calendar-widget-config-sidepanel",
  props: {
    visible: {
      type: Boolean
    }
  },
  data() {
    return {
      viewType: "",
      options: [
        { value: 'day', text: 'day' },
        { value: 'week', text: 'week' },
      ]
    }
  },
  methods: {
    addCalendarWidget: function() {
      let configData = {
        "viewType": this.viewType,
      }
      this.$emit("addConfiguredCalendar", configData);
    },
    closeCalendarWidgetConfig: function() {
      this.$emit("closeCalendarWidgetConfigurator");
    }
  }
}
</script>

<style scoped>

</style>