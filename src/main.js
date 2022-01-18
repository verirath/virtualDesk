import Vue from 'vue'
import router from './router/router.js'
import {BootstrapVue, IconsPlugin} from 'bootstrap-vue'
import axios from 'axios'
import VueAxios from 'vue-axios'
import PortalVue from "portal-vue";



import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue/dist/bootstrap-vue.css'
import App from "./App";
import VueI18n from 'vue-i18n'
import languages from "./i18n/languages.json"


Vue.config.productionTip = false
Vue.use(BootstrapVue)
Vue.use(IconsPlugin)
Vue.use(PortalVue);
Vue.use(VueAxios, axios)
Vue.use(VueI18n)
console.log(languages)

const messages = {
  "en": {
    "setting": {
      "settingsHeader": "This is the settings page",
      "backgroundPicker": "Select the background of your dashboard:",
      "languagePicker": "Select the language of your dashboard:",
      "saveSettings": "Save Dashboard Settings"
    }
  },
  "de": {
    "setting": {
      "settingsHeader": "Das sind die Einstellungen",
      "backgroundPicker": "Wähle den Hintergrund für dein Dashboard",
      "languagePicker": "Wähle die Sprache für dein Dashboard",
      "saveSettings": "Speicher die Einstellungen"
    }
  },
  "it": {
    "setting": {
      "settingsHeader": "Questa è la pagina delle impostazioni",
      "backgroundPicker": "Scegli lo sfondo per il tuo cruscotto",
      "languagePicker": "Scegli la lingua del tuo cruscotto",
      "saveSettings": "Salvare le impostazioni"
    }
  },
  "fr": {
    "setting": {
      "settingsHeader": "Voici les paramètres",
      "backgroundPicker": "Choisis l'arrière-plan de ton tableau de bord",
      "languagePicker": "Choisis la langue de ton tableau de bord",
      "saveSettings": "Enregistre les paramètres"
    }
  }
}


const i18n = new VueI18n({
  locale: 'en', // set locale
  messages, // set locale messages
})

new Vue({
  router,
  render: h => h(App),
  i18n
}).$mount('#app')


