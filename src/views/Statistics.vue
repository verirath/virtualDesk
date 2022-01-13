
<template>
  <div>
    <h1>This is the statistics page</h1>
    <p>Week:</p>
    <statistics></statistics>
    <br>
    <hr style="height: 3px; color: dimgrey">
    <p>Day: </p>
    <Pie ></Pie>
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

  methods:{
    MondayStatistic: function (){
      this.grid
    }
  }



}
</script>

<style scoped>


</style>
