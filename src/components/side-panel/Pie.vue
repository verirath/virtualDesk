
<script>
import { Pie } from "vue-chartjs";

export default {
  name: "Programs",
  extends: Pie,


  mounted() {
    this.gradient = this.$refs.canvas
        .getContext("2d")
        .createLinearGradient(0, 0, 0, 450);
    this.gradient2 = this.$refs.canvas
        .getContext("2d")
        .createLinearGradient(0, 0, 0, 450);
    this.gradient3 = this.$refs.canvas
        .getContext("2d")
        .createLinearGradient(0, 0, 0, 450);
    this.gradient4 = this.$refs.canvas
        .getContext("2d")
        .createLinearGradient(0, 0, 0, 450);
    this.gradient5 = this.$refs.canvas
        .getContext("2d")
        .createLinearGradient(0, 0, 0, 450);

    this.gradient.addColorStop(0, "rgba(255, 0,0, 0.5)");
    this.gradient.addColorStop(0.5, "rgba(255, 0, 0, 0.25)");
    this.gradient.addColorStop(1, "rgba(255, 0, 0, 0)");

    this.gradient2.addColorStop(0, "rgba(0, 231, 255, 0.9)");
    this.gradient2.addColorStop(0.5, "rgba(0, 231, 255, 0.25)");
    this.gradient2.addColorStop(1, "rgba(0, 231, 255, 0)");

    this.gradient3.addColorStop(0, "rgb(0, 153, 92)");
    this.gradient3.addColorStop(0.5, "rgb(0, 153, 92)");
    this.gradient3.addColorStop(1, "rgba(0, 231, 255, 0)");

    this.gradient4.addColorStop(0, "rgb(179, 0, 134)");
    this.gradient4.addColorStop(0.5, "rgb(102, 0, 77)");
    this.gradient4.addColorStop(1, "rgba(255, 0, 0, 0)");

    this.gradient5.addColorStop(0, "rgb(0, 131, 179)");
    this.gradient5.addColorStop(0.5, "rgb(0, 122, 204)");
    this.gradient5.addColorStop(1, "rgba(255, 0, 0, 0)");

    this.renderChart(
        {
          id:"Chart"+Math.random(),
          labels: ["Work", "Social media", "Programming", "Health", "Gaming"],
          position: 'right',
          datasets: [
            {
              backgroundColor: [this.gradient, this.gradient2, this.gradient3, this.gradient4, this.gradient5,  "#00D8FF"],
              data: this.data //Monday
              //data: [8, 2, 5, 0, 0] //Tuesday
              //data: [8, 2, 4, 2, 0] //Wednesday
              //data: [8, 3, 5, 0, 0] //Thursday
              //data: [5, 1, 6, 2, 0] //Friday
              //data: [0, 4, 2, 1, 11] //Saturday
              //data: [0, 5, 1.5, 2, 9] //Sunday
            }
          ]
        },
        { responsive: true, maintainAspectRatio: false }

    );
  },
  props: {
    data: {
      type: Array
    }
  }
};
</script>

<style scoped>

</style>