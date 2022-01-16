<template>
  <div id="dashboard">
    <div class="grid-stack"></div>
      <b-button-toolbar class="dashboardToolbar">
        <b-button-group class="mr-1">
          <b-button size="lg" class="mb-2">
            <router-link to="/settings" class="toolbarRouterButton">
              <b-icon icon="gear-fill" aria-hidden="true"></b-icon>
            </router-link>
          </b-button>
          <b-button size="lg" class="mb-2" @click="openDashboardEinstellungen()">
            <b-icon icon="pencil-fill" aria-hidden="true"></b-icon>
          </b-button>
          <b-button size="lg" class="mb-2">
            <router-link to="/statistics" class="toolbarRouterButton">
              <b-icon icon="bar-chart-line-fill" aria-hidden="true"></b-icon>
            </router-link>
          </b-button>
        </b-button-group>
      </b-button-toolbar>
    <dashboard-einstellungen-sidepanel
        :visible="sidePanelState == 'dashboardEinstellungenOpened'"
        @cancel-dashboard-einstellungen="cancelDashboardEinstellungen"
        @open-add-widgets="openAddWidgets"
    >
    </dashboard-einstellungen-sidepanel>

    <dashboard-add-widgets-sidepanel
        :visible="sidePanelState == 'addWidgets'"
        @addWidget="addWidget"
        @cancel-add-widgets="cancelAddWidgets"
    >
    </dashboard-add-widgets-sidepanel>


  </div>

</template>

<script>
import Vue from 'vue';
import "gridstack/dist/gridstack.css";
import { GridStack } from "gridstack";
import "gridstack/dist/h5/gridstack-dd-native";
import DashboardEinstellungenSidepanel from "../components/side-panel/dashboard-einstellungen-sidepanel";
import DashboardAddWidgetsSidepanel from "../components/side-panel/dashboard-add-widgets-sidepanel";
import dashboardKonfig from '../utils/currentDashboard.json';
import clock from "../components/widgets/clock";
import Favorites from "../components/widgets/Favorites";
import CalendarWidget from "../components/widgets/CalendarWidget";



export default {
  name: "DashboardKonfig",
  components: {DashboardAddWidgetsSidepanel, DashboardEinstellungenSidepanel},
  data() {
    return {
      grid:null,
      sidePanelState:"closed",
      backgroundColor: '#64a5d4',
    }
  },
  items: [
    { x: 2, y: 1, h: 2 },
    { x: 2, y: 4, w: 3},
    { x: 4, y: 2},
    { x: 3, y: 1, h: 2 },
    { x: 0, y: 6, w: 2, h: 2 }
  ],
  mounted: function () {
    // Provides access to the GridStack instance across the Vue component.
    this.grid = GridStack.init({
      float: true,
      cellHeight: '70px',
      minRow: 14,
      maxRow: 14,
      acceptWidgets: true,
      dragIn: '.grid-stack-item',  // class that can be dragged from outside
      dragInOptions: {
        revert: 'invalid',
        scroll: false,
        appendTo: 'body',
        helper: 'clone'
      },
    });
    if(dashboardKonfig.items) {
      for (let item of dashboardKonfig.items) {
        const node = {
          x: item.x,
          y: item.y,
          h: item.h,
          w: item.w,
        };
        node.id = item.widgetType;
        let instance;
        switch (item.widgetType) {
          case "clock":
            instance = this.addClockWidget(item);
            break;
          case "Favorites":
              instance = this.addFavoritesWidget();
              break;
          case "Kalendar":
              instance = this.addCalendarWidget();
              break;
        }
        this.grid.addWidget(instance.$el, node);
      }
    }
    this.disableGrid();
  },
  methods: {
    /** Side-Panel methods **/
    cancelDashboardEinstellungen: function() {
      this.sidePanelState = "closed";
      this.disableGrid();
    },
    openDashboardEinstellungen: function () {
      this.sidePanelState = "dashboardEinstellungenOpened";
      this.enableGrid();
    },
    openAddWidgets: function () {
      this.sidePanelState = "addWidgets";
    },
    cancelAddWidgets: function () {
      this.sidePanelState = "closed";
      this.disableGrid();
    },

    /** Grid methods **/
    addWidget: function(newWidget) {
      this.grid.addWidget(newWidget);
    },
    disableGrid: function() {
      this.grid.enableMove(false);
      this.grid.enableResize(false);
    },
    enableGrid: function() {
      this.grid.enableMove(true);
      this.grid.enableResize(true);
    },
    addClockWidget: function(item) {
      let clockComponent = Vue.extend(clock);
      let instance = new clockComponent();
      instance.title = item.options.title;
      instance.$mount();
      return instance;
    },
    addFavoritesWidget: function() {
      let favoritesComponent = Vue.extend(Favorites);
      let instance = new favoritesComponent();
      instance.$mount();
      return instance;
    },
    addCalendarWidget: function() {
      let calendarComponent = Vue.extend(CalendarWidget);
      let instance = new calendarComponent();
      instance.$mount();
      return instance;
    }
  }
}
</script>

<style lang="scss" scoped>

.grid-stack {
  background-image: url("../assets/defaultBG.png");
  width: 100vm;
//  opacity: 0.5%;
}
.grid-stack-item-content {
  color: red;
  text-align: center;
  background: #18bc9c;
}

.toolbarRouterButton {
  text-decoration: none;
  color: inherit;
}

.dashboardToolbar {
  position: absolute;
  bottom: 0;
  left: 0;
}
</style>