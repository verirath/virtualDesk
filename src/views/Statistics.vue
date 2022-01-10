
<template>
  <div>
    <h1>This is the statistics page</h1>
    <p>CHARTS:</p>
    <statistics></statistics>
    <Pie></Pie>

  </div>
</template>

<script>

import Statistics from "../components/side-panel/statistics";
import Pie from "../components/side-panel/Pie";


export default {
  components: {
    Statistics,
    Pie

  }
}
</script>

<style scoped>

</style>
