<template>
  <div><button type="button" @click="addNewWidget()">Add Sample Widget</button> {{ info }}
    <div class="grid-stack"></div>
  </div>
</template>

<script>
import "gridstack/dist/gridstack.css";
import { GridStack } from "gridstack";
import "gridstack/dist/h5/gridstack-dd-native";


export default {
  name: "DashboardKonfig",
  data() {
    return {
      grid:null,
      info: "",
      count: 0,
      backgroundColor: '#64a5d4',
    }
  },
  items: [
    { x: 2, y: 1, h: 2 },
    { x: 2, y: 4, w: 3},
    { x: 4, y: 2},
    { x: 3, y: 1, h: 2 },
    { x: 0, y: 6, w: 2, h: 2 }
  ],
  mounted: function () {
    // Provides access to the GridStack instance across the Vue component.
    this.grid = GridStack.init({ float: true, cellHeight: '70px', minRow: 15
    });

    // Use an arrow function so that `this` is bound to the Vue instance. Alternatively, use a custom Vue directive on the `.grid-stack` container element: https://vuejs.org/v2/guide/custom-directive.html
    this.grid.on("dragstop", (event, element) => {
      const node = element.gridstackNode;
      // `this` will only access your Vue instance if you used an arrow function, otherwise `this` binds to window scope. see https://hacks.mozilla.org/2015/06/es6-in-depth-arrow-functions/
      this.info = `Dragged Widget #${node.id} to ${node.x},${node.y}`;
    });
  },
  methods: {
    addNewWidget: function () {
      const node = this.$options.items[this.count] || {
        x: Math.round(12 * Math.random()),
        y: Math.round(5 * Math.random()),
        w: Math.round(1 + 3 * Math.random()),
        h: Math.round(1 + 3 * Math.random()),
      };
      node.id = node.content = String("Sample Widget " + this.count++);
      this.grid.addWidget(node);
    },
  },
}
</script>

<style lang="scss" scoped>

.grid-stack {
  background-image: url("../assets/defaultBG.png");
  width: 100vm;
}
.grid-stack-item-content {
  color: red;
  text-align: center;
  background: #18bc9c;
}
</style>