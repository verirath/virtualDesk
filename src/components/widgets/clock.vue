<template>
  <div class="grid-stack-item">
    <div class="custom-grid-stack-item-content">
  <div id="clock">
    <p class="time">{{ time }}</p>
    <p class="date" v-if="includeDate">{{ date }}</p>
    <p class="text">{{ title }}</p>
  </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "clock",
  mounted: function () {
    this.updateTime();
  },
  beforeMount() {
    this.updateTime();
  },
  data() {
    return {
      week:['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
      timerID:setInterval(this.updateTime, 1000),
      time: '',
      date: ''
    }
  },
  props: {
    title: {
      type: String
    },
    includeDate: {
      type: Boolean
    }
  },
  methods: {
    updateTime: function(){
      var cd = new Date();
      this.time = this.zeroPadding(cd.getHours(), 2) + ':' + this.zeroPadding(cd.getMinutes(), 2) + ':' + this.zeroPadding(cd.getSeconds(), 2);
      this.date = this.zeroPadding(cd.getFullYear(), 4) + '-' + this.zeroPadding(cd.getMonth()+1, 2) + '-' + this.zeroPadding(cd.getDate(), 2) + ' ' + this.week[cd.getDay()];
    },
    zeroPadding: function(num, digit) {
      var zero = '';
      for(var i = 0; i < digit; i++) {
        zero += '0';
      }
      return (zero + num).slice(-digit);
    }
  },

}
</script>

<style scoped>
  #clock {
    font-family: 'Share Tech Mono', monospace;
    color: #ffffff;
    text-align: center;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    color: #daf6ff;
    text-shadow: 0 0 20px rgba(10, 175, 230, 1), 0 0 20px rgba(10, 175, 230, 0);
  }
  .time {
    letter-spacing: 0.05em;
    font-size: 40px;
    padding: 5px 0;
  }
  .date {
    letter-spacing: 0.1em;
    font-size: 24px;
  }
  .text {
    letter-spacing: 0.1em;
    font-size: 16px;
    padding: 10px 0 0;
  }

</style>