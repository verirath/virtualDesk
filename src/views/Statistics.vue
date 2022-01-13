
<template>
  <div>
    <h1>This is the statistics page</h1>
    <p>Week:</p>
    <statistics></statistics>
    <br>
    <hr style="height: 3px; color: dimgrey">
    <p>Day: </p>
    <label for="days">Select a day for detailled information:</label>
    <select name="days" id="days" v-model="selectedDay" >
      <option value="monday">Monday</option>
      <option value="tuesday" selected>Tuesday</option>
      <option value="wednesday">Wednesday</option>
      <option value="thursday">Thursday</option>
      <option value="friday">Friday</option>
      <option value="saturday">Saturday</option>
      <option value="sunday">Sunday</option>
    </select>

    <div>
        <Pie id="Montag" :data="montag"></Pie>
        <Pie id="Dienstag" :data="dienstag"></Pie>
        <Pie id="Mittwoch" :data="mittwoch"></Pie>
        <Pie id="Donnerstag" :data="donnerstag"></Pie>
        <Pie id="Freitag" :data="freitag"></Pie>
        <Pie id="Samstag" :data="samstag"></Pie>
        <Pie id="Sonntag" :data="sonntag"></Pie>
    </div>

    <b-button-toolbar>
      <b-button-group class="mr-1">
        <b-button size="lg" class="mb-2">
          <router-link to="/" class="toolbarRouterButton">
            <b-icon icon="back" aria-hidden="true"></b-icon>
          </router-link>
        </b-button>
      </b-button-group>
    </b-button-toolbar>

  </div>

</template>

<script>

import Statistics from "../components/side-panel/statistics";
import Pie from "../components/side-panel/Pie";


export default {
  components: {
    Statistics,
    Pie
  },
  data() {
    return {
      selectedDay: "monday",
      montag: [8, 2, 4, 2, 0],
      dienstag: [8, 2, 5, 0, 0],
      mittwoch: [8, 2, 4, 2, 0],
      donnerstag: [8, 3, 5, 0, 0],
      freitag: [5, 1, 6, 2, 0],
      samstag: [0, 4, 2, 1, 11],
      sonntag: [0, 5, 1.5, 2, 9],
    }
  },



}
</script>

<style scoped>
.toolbarRouterButton {
  text-decoration: none;
  color: inherit;
}

</style>
