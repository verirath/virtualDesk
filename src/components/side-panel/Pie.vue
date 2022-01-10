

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

    this.gradient.addColorStop(0, "rgba(255, 0,0, 0.5)");
    this.gradient.addColorStop(0.5, "rgba(255, 0, 0, 0.25)");
    this.gradient.addColorStop(1, "rgba(255, 0, 0, 0)");

    this.gradient2.addColorStop(0, "rgba(0, 231, 255, 0.9)");
    this.gradient2.addColorStop(0.5, "rgba(0, 231, 255, 0.25)");
    this.gradient2.addColorStop(1, "rgba(0, 231, 255, 0)");

    this.gradient3.addColorStop(0, "rgb(0, 255, 153)");
    this.gradient3.addColorStop(0.5, "rgb(0, 153, 92)");
    this.gradient3.addColorStop(1, "rgba(0, 231, 255, 0)");

    this.renderChart(
        {
          labels: ["Work", "Social media", "Programming", "Health", "Gaming"],
          datasets: [
            {
              backgroundColor: [this.gradient, this.gradient2, this.gradient3, "#00D8FF"],
              data: [37, 16, 27.5, 9, 20]
            }
          ]
        },
        { responsive: true, maintainAspectRatio: false }
    );
  }
};
</script>

<style scoped>

</style>