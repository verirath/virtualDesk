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
        @save-current-dashboard="saveCurrentGrid"
        @cancel-dashboard-einstellungen="cancelDashboardEinstellungen"
        @reset-dashboard="resetDashboard"
        @open-add-widgets="openAddWidgets"
    >
    </dashboard-einstellungen-sidepanel>

    <dashboard-add-widgets-sidepanel
        :visible="sidePanelState == 'addWidgets'"
        @addClock="addNewClockWidget"
        @addCalendar="addNewCalendarWidget"
        @addFavorites="addNewFavoritesWidget"
        @addStickyNote="addNewStickyNoteWidget"
        @addEasterEgg="addNewEasterEggWidget"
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
import axios from "axios";
import stickyNote from "../components/widgets/stickyNote";
import easterEgg from "../components/widgets/easterEgg";

const rgb2hex = (rgb) => `#${rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/).slice(1).map(n => parseInt(n, 10).toString(16).padStart(2, '0')).join('')}`;



export default {
  name: "DashboardKonfig",
  components: {DashboardAddWidgetsSidepanel, DashboardEinstellungenSidepanel},
  data() {
    return {
      grid:null,
      sidePanelState:"closed",
      backgroundColor: '#64a5d4',
      backgroundImagePath:""
    }
  },
  created: function() {
    this.backgroundImagePath = dashboardKonfig.background;
  },
  mounted() {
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
      removable: '#trash'
    });

    if(dashboardKonfig.items) {
      for (let item of dashboardKonfig.items) {
        const node = {
          x: item.x,
          y: item.y,
          h: item.h,
          w: item.w,
          minW: item.minW,
          minH: item.minW
        };
        node.id = item.widgetType;
        let instance;
        switch (item.widgetType) {
          case "clock":
            instance = this.addClockWidget(item);
            break;
          case "favorites":
              instance = this.addFavoritesWidget();
              break;
          case "kalendar":
              instance = this.addCalendarWidget(item);
              break;
          case "stickyNote":
              instance = this.addStickyNoteWidget(item);
              break;
        }
        this.grid.addWidget(instance.$el, node);
      }
    }
    let gridElement = document.getElementsByClassName("grid-stack")[0];

    gridElement.style.backgroundImage  = 'url("http://localhost:3000/dashboard/getBackground/'+this.backgroundImagePath+'")';
    this.disableGrid();
  },
  methods: {
    resetDashboard: function() {
      this.grid.removeAll();
    },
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
      this.sidePanelState = "dashboardEinstellungenOpened";
    },
    saveCurrentGrid: async function () {
      let items = this.grid.getGridItems();
      let json = {
        "items": []
      }
      let currentSticky = 0;
      for (let i = 0; i < items.length; i++) {

        let item = items[i].gridstackNode;
        let itemToAdd = {
          x: item.x,
          y: item.y,
          w: item.w,
          h: item.h,
          minW: item.minW,
          minH: item.minW,
          widgetType: item.id
        };

        switch(item.id) {
          case "clock":
            itemToAdd.options = {
              "title": item.title,
              "includeDate": item.includeDate
            }
            break;
          case "kalendar":
            itemToAdd.options = {
              "viewType": item.viewType
            };
            break;
          case "stickyNote":
            var domElement = document.getElementsByTagName("textarea")[currentSticky];
            var data = domElement.value;
            var color = rgb2hex(domElement.style.backgroundColor);
            itemToAdd.options = {
              "text": data,
              "color": color
            };
            currentSticky++;
            break;
        }

        json.items.push(itemToAdd);
      }
      json.background = this.backgroundImagePath;
      await axios.post("http://127.0.0.1:3000/dashboard/saveCurrentDashboard", json);
      this.cancelDashboardEinstellungen();
    },

    /** Grid methods **/
    addNewClockWidget: function(newWidget) {
      let instance = this.addClockWidget({options: {title: newWidget.title, includeDate: newWidget.includeDate}});
      this.grid.addWidget(instance.$el, newWidget);
    },
    addNewStickyNoteWidget: function(newWidget) {
      let instance = this.addStickyNoteWidget({options: {color: newWidget.color}});
      this.grid.addWidget(instance.$el, newWidget);
    },
    addNewEasterEggWidget: function(newWidget) {
      let instance = this.addEasterEggWidget();
      this.grid.addWidget(instance.$el, newWidget);
    },
    addNewCalendarWidget: function(newWidget) {
      let instance = this.addCalendarWidget({options: {viewType: newWidget.viewType}});
      this.grid.addWidget(instance.$el, newWidget);
    },
    addNewFavoritesWidget: async function (newWidget) {
      await axios.post("http://127.0.0.1:3000/favorites/savePaths", newWidget.paths);
      let instance = this.addFavoritesWidget();
      this.grid.addWidget(instance.$el, newWidget);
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
      if(item.options) {
        instance.title = item.options.title;
        instance.includeDate = item.options.includeDate;
      }
      instance.$mount();
      return instance;
    },
    addStickyNoteWidget: function(item) {
      let stickyNoteComponent = Vue.extend(stickyNote);
      let instance = new stickyNoteComponent();
      if(item.options.color) {
        instance.dynamicBG = {"background-color": item.options.color};
      }
      if(item.options.text) {
        instance.input = item.options.text;
      }
      instance.$mount();
      return instance;
    },
    addEasterEggWidget: function() {
      let easterEggComponent = Vue.extend(easterEgg);
      let instance = new easterEggComponent();
      instance.$mount();
      return instance;
    },
    addFavoritesWidget: function() {
      let favoritesComponent = Vue.extend(Favorites);
      let instance = new favoritesComponent();
      instance.$mount();
      return instance;
    },
    addCalendarWidget: function(item) {
      let calendarComponent = Vue.extend(CalendarWidget);
      let instance = new calendarComponent();
      if(item.options) {
        instance.viewType = item.options.viewType;
      }
      instance.$mount();
      return instance;
    }
  }
}
</script>

<style lang="scss" scoped>

.grid-stack {
  width: 100vm;
  opacity: .9;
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