<template>
  <div class="grid-stack-item">
    <div class="custom-grid-stack-item-content">
      <div class="kalendar">
        <kalendar :configuration="calendar_settings" :events.sync="events" >
          <!-- CREATED CARD SLOT -->
          <div
              slot="created-card"
              slot-scope="{ event_information }"
              class="details-card"
          >
            <h4 class="appointment-title">
              {{ event_information.data.title }}
            </h4>
            <small>
              {{ event_information.data.description }}
            </small>
            <span class="time"
            >{{ event_information.start_time | formatToHours }} -
              {{ event_information.end_time | formatToHours }}</span>
            <button @click="removeEvent(event_information)" class="remove">
              <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                  data-reactid="1326"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>
            </button>
          </div>
          <!-- CREATING CARD SLOT -->
          <div slot="creating-card" slot-scope="{ event_information }">
            <h4 class="appointment-title" style="text-align: left;">
              New Appointment
            </h4>
            <span class="time">
              {{ event_information.start_time | formatToHours }}
              -
              {{ event_information.end_time | formatToHours }}
            </span>
          </div>
          <!-- POPUP CARD SLOT -->
          <div
              slot="popup-form"
              slot-scope="{ popup_information }"
              style="display: flex; flex-direction: column;"
          >
            <h4 style="margin-bottom: 10px">
              New Appointment
            </h4>
            <input
                v-model="new_appointment['title']"
                type="text"
                name="title"
                placeholder="Title"
            />
            <textarea
                v-model="new_appointment['description']"
                type="text"
                name="description"
                placeholder="Description"
                rows="2"
            ></textarea>
            <div class="buttons">
              <button class="cancel" @click="closePopups()">
                Cancel
              </button>
              <button @click="addAppointment(popup_information)">
                Save
              </button>
            </div>
          </div>
        </kalendar>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue';
import { Kalendar } from 'kalendar-vue';
import { DateTime } from 'luxon';


export default {
  name: "CalendarWidget",
  components: {
    Kalendar,
  },
  props: {
    viewType: {
      type: String
    },
  },
  data() {
    return {
      events: [],
      calendar_settings: {
        view_type: this.viewType,
        style: 'material_design',
        cell_height: 25,
        current_day: new Date(),
        read_only: false,
        day_starts_at: 0,
        day_ends_at: 24,
        overlap: false,
        past_event_creation: true
      },
      new_appointment: {
        title: null,
        description: null
      },
    };
  },
  watch: {
    viewType: {
      immediate: true,
      handler (newVal) {
        this.calendar_settings.view_type = newVal;
      }
    },
  },
  created() {
    Vue.filter('formatToHours', (value) => {
      let dt = DateTime.fromISO(value);
      return dt.toLocaleString(DateTime.TIME_24_SIMPLE);
    });
  },
  methods: {
    addAppointment(popup_info) {
      let payload = {
        data: {
          title: this.new_appointment.title,
          description: this.new_appointment.description,
        },
        from: popup_info.start_time,
        to: popup_info.end_time,
      };
      this.$kalendar.addNewEvent(payload);
      this.$kalendar.closePopups();
      this.clearFormData();
    },
    closePopups() {
      this.$kalendar.closePopups();
    },
    clearFormData() {
      this.new_appointment = {
        description: null,
        title: null,
      };
    },
    removeEvent(kalendarEvent) {
      console.log('KalendarEvent', kalendarEvent);
      let day = kalendarEvent.start_time.slice(0, 10);
      this.$kalendar.removeEvent({
        day,
        key: kalendarEvent.key,
        id: kalendarEvent.kalendar_id,
      });
    },
  },

}
</script>

<style lang="scss">
$green: #00f0b5;
$red: #f61067;

.kalendar {
  width: 400px;
  height: 350px !important;
  overflow-y: scroll;
}
kalendar {
  background-color: rgba(250, 205 , 145, 0.59) !important;
}
.details-card {
  display: flex;
  flex-direction: column;
  width: 50px;
  button {
    margin: 0;
    border: none;
    color: #4c4b4b;
    position: absolute;
    padding-right: 0px;
    top: 5px;
    right: 5px;
    cursor: pointer;
    background: transparent;
    svg {
      width: 18px;
      height: 18px;
      fill: white;
    }
  }
  .remove {
    opacity: 0;
    transition: opacity 0.15s;
  }
  &:hover .remove {
    opacity: 1;
  }
}
.popup-event .buttons {
  display: flex;
  justify-content: space-between;
}
.popup-event .buttons button {
  border: none;
  color: #29771c;
  background-color: rgba($green, 0.04);
  padding: 5px 10px;
  &.cancel {
    background-color: rgba($red, 0.04);
    color: $red;
  }
}

.kalendar > * {
  background-color: rgba(186, 170, 220, 0.33) !important;
}
.week-navigator {
  background-color: rgba(186, 170, 220, 0.45) !important;
}.sticky-top {
  background-color: rgba(186, 170, 220, 0.51) !important;
}
ul.kalendar-day {
  background-color: rgba(186, 170, 220, 0.65) !important;
}
</style>