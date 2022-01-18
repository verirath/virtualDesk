<template>

  <b-sidebar id="clock-edit-widget-sidebar" title="Configure the clock widget" right shadow bg-variant="secondary" no-header-close :visible="visible">
    <link href="https://unpkg.com/bootstrap@4.5.2/dist/css/bootstrap.min.css" rel="stylesheet" />
    <br>
    <b-form-group>
      <b-container fluid>
        <b-row>
          <b-col sm="4">
            <label for="title">
              Clock title:
            </label>
          </b-col>
          <b-col sm="8">
            <b-form-input id="title" placeholder="Enter the clock title" v-model="title"></b-form-input>
          </b-col>
        </b-row>
      </b-container>
      <br>
      <b-form-checkbox switch v-model="includeDate">Include Date</b-form-checkbox>
    </b-form-group>
    <template #footer>
      <div class="d-flex bg-dark text-light align-items-center px-3 py-2">
        <b-btn variant="outline-info" @click="addClockWidget()">
          <b-icon icon="check-square-fill" variant="warning" class="widgetIcons"></b-icon>
          Add to Dashboard
        </b-btn>
        <b-btn variant="outline-info" @click="closeClockWidgetConfig()">
          <b-icon icon="arrow-left-square-fill" variant="warning" class="widgetIcons"></b-icon>
          Back
        </b-btn>
      </div>
    </template>
  </b-sidebar>
</template>

<script>

export default {
  name: "clock-widget-config-sidepanel",
  props: {
    visible: {
      type: Boolean
    }
  },
  data() {
    return {
      includeDate: false,
      title: ""
    }
  },
  methods: {
    addClockWidget: function() {
      let configData = {
        "includeDate": this.includeDate,
        "title": this.title
      }
      this.$emit("addConfiguredClock", configData);
    },
    closeClockWidgetConfig: function() {
      this.$emit("closeClockWidgetConfigurator");
    }
  }
}
</script>

<style scoped>

</style>