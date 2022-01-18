<template>
  <b-sidebar id="favorites-edit-widget-sidebar" title="Configure the favorites widget" right shadow bg-variant="secondary" no-header-close :visible="visible">
    <br>
    <p>
      Here you can add the exact path of each application to be able to start them within the favorites Widget.
      Path has to be in that schema: e.g. C:\Program Files\Microsoft Office\root\Office16\WINWORD.EXE
    </p>
    <b-form-group>
      <b-container fluid>
        <b-row>
          <b-col sm="4">
            <label for="discord">
              Path to your discord exe:
            </label>
          </b-col>
          <b-col sm="8">
            <b-form-input id="discord" placeholder="Enter the full discord path" v-model="discordPath"></b-form-input>
          </b-col>
        </b-row>
        <b-row>
          <b-col sm="4">
            <label for="chrome">
              Path to your chrome exe:
            </label>
          </b-col>
          <b-col sm="8">
            <b-form-input id="chrome" placeholder="Enter the full chrome path" v-model="chromePath"></b-form-input>
          </b-col>
        </b-row>
        <b-row>
          <b-col sm="4">
            <label for="intellij">
              Path to your intellij exe:
            </label>
          </b-col>
          <b-col sm="8">
            <b-form-input id="intellij" placeholder="Enter the full intellij path" v-model="intellijPath"></b-form-input>
          </b-col>
        </b-row>
        <b-row>
          <b-col sm="4">
            <label for="word">
              Path to your word exe:
            </label>
          </b-col>
          <b-col sm="8">
            <b-form-input id="word" placeholder="Enter the full word path" v-model="wordPath"></b-form-input>
          </b-col>
        </b-row>
        <b-row>
          <b-col sm="4">
            <label for="spotify">
              Path to your spotify exe:
            </label>
          </b-col>
          <b-col sm="8">
            <b-form-input id="spotify" placeholder="Enter the full spotify path" v-model="spotifyPath"></b-form-input>
          </b-col>
        </b-row>
      </b-container>
    </b-form-group>
    <template #footer>
      <div class="d-flex bg-dark text-light align-items-center px-3 py-2">
        <b-btn variant="outline-info" @click="addFavoritesWidget()">
          <b-icon icon="check-square-fill" variant="warning" class="widgetIcons"></b-icon>
          Add to Dashboard
        </b-btn>
        <b-btn variant="outline-info" @click="closeFavoritesWidgetConfig()">
          <b-icon icon="arrow-left-square-fill" variant="warning" class="widgetIcons"></b-icon>
          Back
        </b-btn>
      </div>
    </template>
  </b-sidebar>
</template>

<script>
export default {
  name: "favorites-widget-config-sidepanel",
  props: {
    visible: {
      type: Boolean
    }
  },
  data() {
    return {
      discordPath: "",
      chromePath: "",
      intellijPath: "",
      wordPath: "C:\\Program Files\\Microsoft Office\\root\\Office16\\WINWORD.EXE",
      spotifyPath: "",
    }
  },
  methods: {
    addFavoritesWidget: function() {
      let configData = {
        "discordPath": this.discordPath,
        "chromePath": this.chromePath,
        "intellijPath": this.intellijPath,
        "wordPath": this.wordPath,
        "spotifyPath": this.spotifyPath,
      }
      this.$emit("addConfiguredFavorites", configData);
    },
    closeFavoritesWidgetConfig: function() {
      this.$emit("closeFavoritesWidgetConfigurator");
    }
  }
}
</script>

<style scoped>

</style>