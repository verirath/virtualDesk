<template>
  <div class="settings">
    <h1>{{$t("setting.settingsHeader")}}</h1>
    <br>
    <br>

    <p>{{$t("setting.backgroundPicker")}}</p>
    <b-form-select v-model="background" :options="options" style="margin-right: 50px"></b-form-select>
    <br><br>
    <p>{{$t("setting.languagePicker")}}</p>
    <b-form-select v-model="$i18n.locale" :options="languages" style="margin-right: 50px"></b-form-select>
    <br><br>

    <b-btn variant="outline-info" @click="saveSettings()">

      <b-icon icon="check-square-fill" variant="info" class="widgetIcons"></b-icon>
      {{$t("setting.saveSettings")}}
    </b-btn>
    <br>
    <br>
    <b-progress :value="progressBarValue" variant="info" striped :animated="true" class="mt-2" v-if="progressVisible"></b-progress>
    <p style="color: lightgreen">{{saveMessage}}</p>
    <br>
    <br>
    <br>
    <br>

    <b-button-toolbar class="buttonToolbar">
      <b-button-group class="mr-1">
        <b-button size="lg" class="mb-2">
          <router-link to="/" class="toolbarRouterButton">
            <b-icon icon="house" aria-hidden="true"></b-icon>
          </router-link>
        </b-button>
      </b-button-group>
    </b-button-toolbar>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      background: "",
      saveMessage: "",
      progressBarValue: 0,
      progressVisible: false,
      options: [
        { value: 'defaultBG.png', text: 'Default Background' },
        { value: 'EdgyCarBackground.jpeg', text: 'Car Background' },
        { value: 'ClearLake.jpeg', text: 'Clear Lake Background' },
        { value: 'Pastel_Minimal_Abstract_Desktop_Wallpaper.png', text: 'Abstract Background' },
      ],
      languages: [
        { value: 'de', text: 'Deutsch' },
        { value: 'en', text: 'English' },
        { value: 'it', text: 'Italiano' },
        { value: 'fr', text: 'Français' },
      ],
      language: ""
    }
  },
  methods: {
    saveSettings: function() {
      axios.get("http://127.0.0.1:3000/dashboard/saveBackground/"+this.background);

      this.progressVisible = true;
      this.timer = setInterval(() => {
        this.progressBarValue += 5;

        if(this.progressBarValue === 100) {
          clearInterval(this.timer);
          this.saveMessage = "Settings successfully saved!";
        }
      }, 75);
    },

  },
}
</script>
<style lang="scss" scoped>
.toolbarRouterButton {
  text-decoration: none;
  color: inherit;
}

.buttonToolbar {
  position: absolute;
  bottom: 0;
  left: 0;
}
</style>