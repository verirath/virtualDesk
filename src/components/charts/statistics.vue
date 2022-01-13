
<script>
import { Bar } from 'vue-chartjs'

export default {
  name: "Statistics",
  extends: Bar,

  data() {
    return {
      chartData: {
        labels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
        ],
        datasets: [{
          label: 'Work',
          data: [8, 8, 8, 8, 5, 0, 0],
          backgroundColor: "rgba(255, 0, 0, 0.25)",
        },
          {
            label: 'Social media',
            data: [2, 2, 2, 3, 1, 4, 5],
            backgroundColor: "rgba(102, 214, 255)",
          },
          {
            label: 'Programming',
            data: [4, 5, 4, 5, 6, 2, 1.5],
            backgroundColor: "rgb(0, 153, 92)",
          },
          {
            label: 'Health',
            data: [2, 0, 2, 0, 2, 1, 2],
            backgroundColor: "rgb(179, 0, 134)",
          },
          {
            label: 'Gaming',
            data: [0, 0, 0, 0, 0, 11, 9],
            backgroundColor: "rgb(0, 131, 179)",
          },
        ]
      },
      options: {
        scales: {
          yAxes: [{
            ticks: {
              beginAtZero: true
            },
            gridLines: {
              display: true
            }
          }],
          xAxes: [{
            gridLines: {
              display: false
            }
          }]
        },
        legend: {
          display: true
        },
        responsive: true,
        maintainAspectRatio: false
      }
    }
  },
  mounted() {
    this.renderChart(this.chartData, this.options)
  }
}

</script>

<style scoped>

</style>