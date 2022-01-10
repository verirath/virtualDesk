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
          backgroundColor: '#0099cc',
        },
          {
            label: 'Social media',
            data: [2, 2, 2, 3, 1, 3, 3],
            backgroundColor: '#808080',
          },
          {
            label: 'Programming',
            data: [4, 5, 4, 5, 6, 2, 1.5],
            backgroundColor: '#006080',
          },
          {
            label: 'Health',
            data: [2, 0, 2, 0, 2, 1, 2],
            backgroundColor: '#990099',
          },
          {
            label: 'Gaming',
            data: [0, 0, 0, 0, 0, 11, 9],
            backgroundColor: '#248f24',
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