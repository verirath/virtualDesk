
<template>
  <div>
    <h1>This is the statistics page</h1>
    <p>CHARTS:</p>


    <statistics></statistics>
    <searchBarWidget></searchBarWidget>
    <Favorites></Favorites>
  </div>
</template>

<script>

import Statistics from "../components/side-panel/statistics";
import searchBarWidget from "../components/widgets/Search-bar";
import Favorites from "../components/widgets/Favorites";


export default {
  components: {
    Statistics,
    searchBarWidget,
    Favorites
  }
}
</script>

<style scoped>

</style>
