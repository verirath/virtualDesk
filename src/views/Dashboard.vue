<template>
  <div class="dashboard">
    <VDDashboardMenu
        :editable="editable"
        :user-dashboards="userDashboards"
        :current-dashboard-id="currentDashboardId"
        :widgets="widgets"
        :dashboard="dashboard"
        :permissions="permissions"
        @open-new-dashboard-panel="openNewDashboardPanel"
        @tab-clicked="onSelectDashboardTab"
        @tab-closed="onCloseDashboardTab"
        @start-editing="editDashboard"
        @cancel-editing="cancelEditing"
        @save-dashboard="saveDashboard"
    />

    <div class="dashboard-grid" :class="{ editable, shrink: sidePanelState !== 'closed' }">
      <div
          v-show="!showCallToActionButton"
          class="grid-stack dark-grid"
      > </div>

      <VDSidePanel :active="sidePanelState !== 'closed'">
        <VDBlueprintSidePanel
            v-if="sidePanelState == 'blueprints'"
            :blueprints="blueprints"
            @blueprint-add="createWidget"
            @cancel-editing="cancelEditing"
            @save-dashboard="saveDashboard"
            @open-dashboard-configuration-side-panel="editDashboard"
        />
        <VDNewDashboardSidePanel
            v-if="sidePanelState === 'new-dashboard'"
            :is-new-dashboard="isNewDashboard"
            :permissions="permissions"
            :openable-dashboards="openableDashboards"
            @cancel-new-dashboard-panel="cancelNewDashboardPanel"
            @edit-new-dashboard="editNewDashboard"
            @open-new-dashboard-preview="openNewDashboardPreview"
            @update-dashboard-preview="updateDashboardPreview"
            @load-template-preview="loadTemplatePreview"
            @open-dashboard="openDashboard"
        />


      </VDSidePanel>
    </div>
  </div>
</template>

<script>


import VDSidePanel from "../components/side-panel/VDSidePanel";
import VDBlueprintSidePanel from "../components/side-panel/VDBlueprintSidePanel";
import VDDashboardMenu from "../components/VDDashboardMenu";
import {createDashboard} from "../utils/api";
import {GridStack} from "gridstack";
import VDNewDashboardSidePanel from "../components/side-panel/VDNewDashboardSidePanel";

export default {
  name: 'Dashboard',
  components: {
    VDSidePanel,
    VDBlueprintSidePanel,
    VDDashboardMenu,
    VDNewDashboardSidePanel
  },
  data() {
    return {
      editable: false,
      currentDashboardId: null,
      dashboard: {},
      sidePanelState: "closed",
      blueprints: [],
      widgets: [],
      grid: null,
      userDashboards: [],
      openableDashboards: [],
      permissions: {
        canEditDashboard: false,
        canManageGlobalTemplate: false,
      },
    }
  },
  mounted() {
    this.grid = GridStack.init({
      float: false,
      resizable: { autoHide: false, handles: "se" }, // always render resize handle in edit mode
      acceptWidgets: true, // accept widgets from outside the grid
      dragIn: ".blueprint-item",
      handle: ".drag-handle",
      disableDrag: !this.editable,
      disableResize: !this.editable,
      cellHeight: "80px",
      margin: "5px",
      minRow: 10,
      disableOneColumnMode: true,
    });
    this.grid.enableResizeAsConfigured = () => {
      // * we manually enbale resizing per widget since gridstack's enableResize will enable resizing for every widget
      this.grid.opts.disableResize = false;
      this.grid.engine.nodes.forEach((node) => {
        // * we decide if a widget should be resizable by the initially attached resize attribute
        // * if gs-no-resize is set the widget is not resizable
        this.grid.resizable(node.el, node.el.getAttribute("gs-no-resize") == null);
      });
    }
    // * sync layout from grid to vue after every user action
    this.grid.on("change", () => {
      this.syncVueGrid();
    });
  },
  computed: {
    showCallToActionButton() {
      return this.userDashboards.length === 0;
    },
    isNewDashboard() {
      return Boolean(
          (
              this.userDashboards.find(
                  (dashboard) => dashboard.id == this.currentDashboardId
              ) || { new: undefined }
          ).new
      );
    },

  },
  methods: {
    saveDashboard() {
      this.dashboard.configuration.layout = this.grid.save(false);
      this.stopEditMode();
      this.currentWidgetId = null;

      if (this.isNewDashboard) {
        this.createDashboard();
      } else {
        this.updateDashboard();
      }
      window.scrollTo(0, 0);
    },
    editDashboard() {
      this.startEditing();
    },
    startEditing() {
      this.editable = true;
      this.sidePanelState = "dashboard-settings";
      this.grid.enableMove(true);
      this.grid.enableResizeAsConfigured();
      this.widgetsCopy = JSON.parse(JSON.stringify(this.widgets));
      this.dashboardCopy = JSON.parse(JSON.stringify(this.dashboard));
    },
    editNewDashboard() {
      this.startEditing();
      if (!this.currentDashboardId.includes("-")) {
        this.sidePanelState = "blueprints";
      }
    },
    cancelEditing() {
      this.currentWidgetId = null;
      if (this.isNewDashboard) {
        this.cancelNewDashboard();
      } else {
        this.restoreDashboard();
      }
    },
    openNewDashboardPreview(dashboard) {
      this.dashboard = JSON.parse(JSON.stringify(dashboard));
      this.widgets = [];
      this.userDashboards.push({
        id: dashboard.id,
        new: true,
        title: dashboard.title,
      });
      this.$nextTick(() => {
        this.setDashboardUrl(dashboard.id);
      });
    },
    updateDashboardPreview(updatedDashboard) {
      this.dashboard.configuration.params =
          updatedDashboard.configuration.params;
      this.dashboard.title = updatedDashboard.title;
      this.dashboard.description = updatedDashboard.description;
      this.dashboard.isGlobalTemplate = updatedDashboard.isGlobalTemplate;
      this.userDashboards.forEach((dashboard, index) => {
        if (dashboard.id == this.dashboard.id) {
          this.userDashboards[index].description = updatedDashboard.description;
          this.userDashboards[index].title = updatedDashboard.title;
        }
      });
    },

    cancelNewDashboard() {
      this.stopEditMode();
      this.clearNewDashboards();
      if (this.navigationConfimation) {
        this.setDashboardUrl(this.navigationConfimation);
      } else {
        this.openLastDashboard();
      }
      this.syncGridStack();
    },
    openDashboard(dashboard) {
      this.userDashboards.push(dashboard);
      this.openableDashboards = this.openableDashboards.filter(
          (d) => d.id !== dashboard.id
      );
      //updateOpenDashboards(this.userDashboards.map((item) => item.id));
      this.setDashboardUrl(dashboard.id);
      this.stopEditMode();
      this.sidePanelState = "closed";
    },
    restoreDashboard() {
      this.stopEditMode();
      this.grid.removeAll(false);
      this.widgets = JSON.parse(JSON.stringify(this.widgetsCopy));
      this.dashboard = Object.assign(
          {},
          this.dashboard,
          JSON.parse(JSON.stringify(this.dashboardCopy))
      );
      this.updateTabTitle();
      this.syncGridStack();
      if (this.navigationConfimation) {
        this.setDashboardUrl(this.navigationConfimation);
      }
    },
    loadTemplatePreview(templateId) {
      this.userDashboards.forEach((dashboard, index) => {
        if (dashboard.id == this.currentDashboardId) {
          this.userDashboards[index].id = templateId;
        }
      });
      this.widgets = [];
      this.dashboard.configuration.layout = [];
      if (templateId.includes("-")) {
        this.reconfigDashboardAfterLoading = {
          title: this.dashboard.title,
          description: this.dashboard.description,
          params: this.dashboard.configuration.params,
          isGlobalTemplate: this.dashboard.isGlobalTemplate,
        };
      }
      this.$nextTick(() => {
        this.setDashboardUrl(templateId);
      });
    },
    updateTabTitle() {
      this.userDashboards = this.userDashboards.map((dashboard) => {
        if (this.dashboard.id == dashboard.id) {
          dashboard.title = this.dashboard.title;
        }
        return dashboard;
      });
    },
    clearNewDashboards() {
      this.userDashboards = this.userDashboards.filter(
          (dashboard) => !dashboard.new
      );
    },
    openLastDashboard() {
      if (this.userDashboards.length > 0) {
        this.setDashboardUrl(
            this.userDashboards[this.userDashboards.length - 1].id
        );
      } else {
        this.setDashboardUrl("");
        this.dashboard = {};
        this.dashboardCopy = {};
        this.widgets = [];
        this.widgetsCopy = [];
        this.currentDashboardId = "";
      }
    },
    createDashboard() {
      return createDashboard(this.dashboard, this.widgets)
          .then((response) => {
            this.userDashboards.forEach((dashboard, index) => {
              if (dashboard.id == this.dashboard.id) {
                this.userDashboards[index].id = response.data.dashboard.id;
                this.userDashboards[index].new = false;
                this.userDashboards[index].description =
                    response.data.dashboard.description;
              }
            });
            //updateOpenDashboards(this.userDashboards.map((item) => item.id));
            this.dashboard = Object.assign(
                {},
                this.dashboard,
                response.data.dashboard
            );
            this.widgets = response.data.widgets;
            this.dashboard.id = response.data.dashboard.id;
            this.stopEditMode();
            this.syncGridStack();
            this.setDashboardUrl(response.data.dashboard.id);
          })
          .catch(() => {
            console.log(this.$gettext("Dashboard could not be saved"));
          });
    },

    stopEditMode() {
      this.editable = false;
      this.sidePanelState = "closed";
      this.modalState = "closed";
      this.grid.disable();
    },



    /**
     * * Tab navigation
     */
    setCurrentDashboard() {
      // * currentDashboardId is set to the id from the URL
      const urlParams = new URLSearchParams(window.location.search);
      const dashboardId = urlParams.get("dashboard_id");
      this.currentDashboardId = dashboardId;
    },
    onSelectDashboardTab(id) {
      if (this.editable || this.isNewDashboard) {
        this.openAbortEditingModal(id);
        return;
      }
      this.setDashboardUrl(id);
    },
    onCloseDashboardTab(id) {
      if (this.userDashboards.length == 1) {
        this.sidePanelState = "new-dashboard";
      }
      if (this.isNewDashboard) {
        this.cancelNewDashboardPanel();
        return;
      }
      if (this.editable) {
        this.openAbortEditingModal(id);
        return;
      }
      const closingTabIndex = this.userDashboards.findIndex(
          (item) => item.id === id
      );
      const closingTabId = this.userDashboards[closingTabIndex].id;
      this.openableDashboards.push(this.userDashboards[closingTabIndex]);
      this.userDashboards.splice(closingTabIndex, 1);
      //updateOpenDashboards(this.userDashboards.map((item) => item.id));
      if (this.currentDashboardId === closingTabId) {
        if (closingTabIndex > 0) {
          this.setDashboardUrl(this.userDashboards[closingTabIndex - 1].id);
        } else {
          if (this.userDashboards.length > 0) {
            this.setDashboardUrl(this.userDashboards[0].id);
          } else {
            this.setDashboardUrl("");
            this.dashboard = {};
            this.dashboardCopy = {};
            this.widgets = [];
            this.widgetsCopy = [];
            this.currentDashboardId = "";
          }
        }
      }
    },
    setDashboardUrl(dashboardId) {
      this.navigationConfimation = null;
      const url = new URL(window.location.href);
      const params = new URLSearchParams(url.search);
      params.set("dashboard_id", dashboardId);
      url.search = params.toString();
      window.history.replaceState({}, document.title, url);
    },

    /**
     * * Tabs and Modals
     */
    openNewDashboardPanel() {
      if (this.editable) {
        this.openAbortEditingModal(this.dashboard.id);
        return;
      }
      this.sidePanelState = "new-dashboard";
    },
    cancelNewDashboardPanel() {
      this.sidePanelState = "closed";
      this.clearNewDashboards();
      this.openLastDashboard();
      this.stopEditMode();
    },
    openAbortEditingModal(id) {
      this.navigationConfimation = id;
      this.modalState = "abort-editing-modal";
    },
    closeAbortEditingModal() {
      this.modalState = "closed";
      this.navigationConfimation = null;
    },
    openDeleteDashboardModal() {
      this.modalState = "delete-dashboard-modal";
    },


    /**
     * * Sync state of gridstack and vue
     */
    syncGridStack() {
      this.$nextTick(() => {
        this.grid.removeAll(false);
        this.dashboard.configuration.layout.forEach((widget) => {
          this.grid.makeWidget(`[id='${widget.id}']`);
        });
        this.syncVueGrid();
      });
    },
    syncVueGrid() {
      this.dashboard.configuration.layout = this.grid.save(false);
    },

  }
}
</script>
