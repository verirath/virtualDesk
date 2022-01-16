<template>
  <b-sidebar id="dashboard-add-widget-sidebar" title="Widgets hinzufügen" right shadow bg-variant="secondary" no-header-close :visible="visible">
    <br>
    <p>
      Widgets can be added by clicking on them. The widget will be added wherever it fits. Widgets can be moved by drag and drop.
    </p>
    <br>
    <b-container fluid class="Row">
      <b-row class="addableWidget">
        <b-col>
          <b-btn variant="outline-info" @click="addNewClockWidget()">
            <b-icon icon="clock" variant="warning" class="widgetIcons"></b-icon>
            Add a clock Widget
          </b-btn>
        </b-col>
      </b-row>
      <b-row class="addableWidget">
        <b-col>
          <b-btn variant="outline-info" @click="addNewCalendarWidget()">
            <b-icon icon="calendar" variant="warning" class="widgetIcons"></b-icon>
            Add a Calendar Widget
          </b-btn>
        </b-col>
      </b-row>
      <b-row class="addableWidget">
        <b-col>
          <b-btn variant="outline-info" @click="addNewFavoritesWidget()">
            <b-icon icon="app-indicator" variant="warning" class="widgetIcons"></b-icon>
            Add a Favorites Widget
          </b-btn>
        </b-col>
      </b-row>
      <b-row class="addableWidget">
      <b-col>
        <b-btn variant="outline-info" @click="addNewStickyNoteWidget()">
          <b-icon icon="bookmark-dash" variant="warning" class="widgetIcons"></b-icon>
          Add a StickyNote Widget
        </b-btn>
      </b-col>
      </b-row>
    </b-container>

    <template #footer>
      <div class="d-flex bg-dark text-light align-items-center px-3 py-2">
        <b-button size="md" variant="info" @click="$emit('cancel-add-widgets')">Close</b-button>
      </div>
    </template>
  </b-sidebar>
</template>

<script>
export default {
  name: "dashboard-add-widgets-sidepanel",
  components: {},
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
    addNewClockWidget: function () {
      const node = {
        autoPosition:true,
        minW: 2,
        minH: 3
      };
      node.id = 'clock';
      this.$emit('addClock', node);
    },
    addNewCalendarWidget: function () {
      const node = {
        autoPosition:true,
        minW: 6,
        minH: 5
      };
      node.id = 'kalendar';
      this.$emit('addCalendar', node);
    },
    addNewFavoritesWidget: function () {
      const node = {
        autoPosition:true,
        minW: 3,
        minH: 3
      };
      node.id = 'favorites';
      this.$emit('addFavorites', node);
    },
    addNewStickyNoteWidget: function () {
      const node = {
        autoPosition:true,
        minW: 1,
        minH: 2
      };
      node.id = 'stickyNote';
      node.color = {"background-color": this.generator()};
      this.$emit('addStickyNote', node);
    },
    generator: function(){
      return '#'+(Math.random()*0xFFFFFF<<0).toString(16);
    }
  }
}
</script>

<style scoped>
.addableWidget {
  margin-bottom: 20px;
}
.widgetIcons {
  margin-right: 5px;
}
</style>