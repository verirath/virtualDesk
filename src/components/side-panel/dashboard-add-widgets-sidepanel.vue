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
          <b-btn variant="outline-info" @click="openClockConfigSidePanel()">
            <b-icon icon="clock" variant="warning" class="widgetIcons"></b-icon>
            Add a clock Widget
          </b-btn>
        </b-col>
      </b-row>
      <b-row class="addableWidget">
        <b-col>
          <b-btn variant="outline-info" @click="openCalendarConfigSidePanel()">
            <b-icon icon="calendar" variant="warning" class="widgetIcons"></b-icon>
            Add a Calendar Widget
          </b-btn>
        </b-col>
      </b-row>
      <b-row class="addableWidget">
        <b-col>
          <b-btn variant="outline-info" @click="openFavoritesConfigSidePanel()">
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
      <b-row class="addableWidget">
        <b-col>
          <b-btn variant="outline-info" @click="addNewEasterEggWidget()">
            <b-icon icon="egg-fried" variant="warning" class="widgetIcons"></b-icon>
            Add a Easter Egg Widget
          </b-btn>
        </b-col>
      </b-row>
    </b-container>

    <template #footer>
      <div class="d-flex bg-dark text-light align-items-center px-3 py-2">
        <b-button size="md" variant="info" @click="$emit('cancel-add-widgets')">Close</b-button>
      </div>
    </template>
    <clock-widget-config-sidepanel
        :visible="sidePanelState == 'clockConfig'"
        @addConfiguredClock="addNewClockWidget"
        @closeClockWidgetConfigurator="closeClockWidgetConfigurator"
        ></clock-widget-config-sidepanel>

    <calendar-widget-config-sidepanel
        :visible="sidePanelState == 'calendarConfig'"
        @addConfiguredCalendar="addNewCalendarWidget"
        @closeCalendarWidgetConfigurator="closeCalendarWidgetConfigurator"
    ></calendar-widget-config-sidepanel>

    <favorites-widget-config-sidepanel
        :visible="sidePanelState == 'favoritesConfig'"
        @addConfiguredFavorites="addNewFavoritesWidget"
        @closeFavoritesWidgetConfigurator="closeFavoritesWidgetConfigurator"
    >

    </favorites-widget-config-sidepanel>
  </b-sidebar>
</template>

<script>

import ClockWidgetConfigSidepanel from "./config-side-panels/clock-widget-config-sidepanel";
import CalendarWidgetConfigSidepanel from "./config-side-panels/calendar-widget-config-sidepanel";
import FavoritesWidgetConfigSidepanel from "./config-side-panels/favorites-widget-config-sidepanel";
export default {
  name: "dashboard-add-widgets-sidepanel",
  components: {FavoritesWidgetConfigSidepanel, CalendarWidgetConfigSidepanel, ClockWidgetConfigSidepanel},
  props: {
    visible: {
      type: Boolean
    }
  },
  data() {
    return {
      count: 0,
      sidePanelState:"closed",
    }
  },
  methods: {
    addNewClockWidget: function (configurationDetails) {
      this.closeClockWidgetConfigurator();
      const node = {
        autoPosition:true,
        minW: 2,
        minH: 3
      };
      node.title = configurationDetails.title;
      node.includeDate = configurationDetails.includeDate;
      node.id = 'clock';
      this.$emit('addClock', node);
    },
    addNewCalendarWidget: function (configurationDetails) {
      this.closeCalendarWidgetConfigurator();
      const node = {
        autoPosition:true,
        minW: 3,
        minH: 6
      };
      node.id = 'kalendar';
      node.viewType = configurationDetails.viewType;
      this.$emit('addCalendar', node);
    },
    addNewFavoritesWidget: function (configurationDetails) {
      this.closeFavoritesWidgetConfigurator();
      const node = {
        autoPosition:true,
        minW: 3,
        minH: 3
      };
      node.id = 'favorites';
      node.paths = configurationDetails;
      this.$emit('addFavorites', node);
    },
    addNewStickyNoteWidget: function () {
      const node = {
        autoPosition:true,
        minW: 1,
        minH: 2,
        noResize:true
      };
      node.id = 'stickyNote';
      node.color = this.generator();
      this.$emit('addStickyNote', node);
    },
    addNewEasterEggWidget: function() {
      const node = {
        autoPosition:true,
        minW: 1,
        minH: 2,
        noResize:true
      };
      node.id = 'easterEgg';
      node.color = this.generator();
      this.$emit('addEasterEgg', node);
    },
    generator: function(){
      return '#'+(Math.random()*0xFFFFFF<<0).toString(16);
    },
    openClockConfigSidePanel: function () {
      this.sidePanelState = "clockConfig";
    },
    openCalendarConfigSidePanel: function () {
      this.sidePanelState = "calendarConfig";
    },
    openFavoritesConfigSidePanel: function () {
      this.sidePanelState = "favoritesConfig";
    },
    closeClockWidgetConfigurator: function() {
      this.sidePanelState = "closed";
    },
    closeCalendarWidgetConfigurator: function() {
      this.sidePanelState = "closed";
    },
    closeFavoritesWidgetConfigurator: function() {
      this.sidePanelState = "closed";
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