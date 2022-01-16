
<template>
  <div>
    <h1>This is the statistics page</h1>
    <p>Week:</p>
    <statistics></statistics>
    <br>
    <hr style="height: 3px; color: dimgrey">
    <div class="container">
      <div class="row">
        <div class="col">

        </div>
        <div class="col">
          <b-form-group label="Select a day for detailled information:">
            <b-select name="days" id="days" v-model="selectedDay" bg-variant="dark" class="form-select form-select-sm">
              <option value="monday" selected>Monday</option>
              <option value="tuesday">Tuesday</option>
              <option value="wednesday">Wednesday</option>
              <option value="thursday">Thursday</option>
              <option value="friday">Friday</option>
              <option value="saturday">Saturday</option>
              <option value="sunday">Sunday</option>
            </b-select>

            <br>
          </b-form-group>
        </div>
        <div class="col">
        </div>
      </div>
    </div>

    <div>
        <Pie id="Montag" :data="montag" v-show="selectedDay==='monday'" style="height: 400px"></Pie>
        <Pie id="Dienstag" :data="dienstag" v-show="selectedDay==='tuesday'" style="height: 400px"></Pie>
        <Pie id="Mittwoch" :data="mittwoch" v-show="selectedDay==='wednesday'" style="height: 400px"></Pie>
        <Pie id="Donnerstag" :data="donnerstag" v-show="selectedDay==='thursday'" style="height: 400px"></Pie>
        <Pie id="Freitag" :data="freitag" v-show="selectedDay==='friday'" style="height: 400px"></Pie>
        <Pie id="Samstag" :data="samstag" v-show="selectedDay==='saturday'" style="height: 400px"></Pie>
        <Pie id="Sonntag" :data="sonntag" v-show="selectedDay==='sunday'" style="height: 400px"></Pie>
    </div>

    <b-button-toolbar>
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

import Statistics from "../components/charts/statistics";
import Pie from "../components/charts/Pie";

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
