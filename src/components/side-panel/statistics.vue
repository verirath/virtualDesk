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
          backgroundColor: '#2554FF',
        },
          {
            label: 'Gaming',
            data: [4, 1, 0, 0, 0, 11, 9],
            backgroundColor: '#003f5c',

          },
          {
            label: 'Health',
            data: [2, 0, 2, 0, 2, 0, 2],
            backgroundColor: '#2f4b7c',
          },
          {
            label: 'Social media',
            data: [2, 2, 2, 3, 1, 3, 3],
            backgroundColor: '#665191',

          },
          {
            label: 'Programming',
            data: [0, 0, 4, 5, 6, 2, 0],
            backgroundColor: '#665191',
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