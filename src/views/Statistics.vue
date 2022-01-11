
<template>
  <div>
    <h1>This is the statistics page</h1>
    <p>CHARTS:</p>
    <statistics></statistics>
    <searchBarWidget></searchBarWidget>
  </div>
</template>

<script>

import Statistics from "../components/side-panel/statistics";
import searchBarWidget from "../components/widgets/Search-bar";


export default {
  components: {
    Statistics,
    searchBarWidget
  }
}
</script>

<style scoped>

</style>
