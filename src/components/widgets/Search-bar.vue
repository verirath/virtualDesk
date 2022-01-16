<template>
  <div>
    <div class="autosuggest-container">
      <b-icon icon="search" style="height: 30px; width: 50px;" ></b-icon>
      <vue-autosuggest
          v-model="query"
          :suggestions="filteredOptions"
          @focus="focusMe"
          @click="clickHandler"
          @input="onInputChange"
          @selected="onSelected"
          :get-suggestion-value="getSuggestionValue"
          :input-props="{id:'autosuggest__input', placeholder:'Search'}">
       <div slot-scope="{suggestion}" style="display: flex; align-items: center; ">
          <div style="{ display: 'flex', color: 'black'}" id="autos">{{suggestion.item.name}}</div>
  </div>
      </vue-autosuggest>
    </div>


  </div>
</template>

<script>
import { VueAutosuggest } from 'vue-autosuggest';
export default {
  name: "searchBarWidget",
  components: {
    VueAutosuggest
  },
  data() {
    return {
      query: "",
      selected: "",
      suggestions: [
        {
          data: [
            { id: 1, name: "Word" },
            { id: 2, name: "Excel"},
            { id: 3, name: "IntelliJ"},
            { id: 4, name: "Spotify"},
            { id: 5, name: "Outlook"},
            { id: 3, name: "Google Chrome"},
            { id: 3, name: "Discord"},
            { id: 3, name: "Photoshop"},
            { id: 3, name: "Premiere"}
          ]
        }
      ]
    };
  },
  computed: {
    filteredOptions() {
      return [
        {
        data: this.suggestions[0].data.filter(option => {
            return option.name.toLowerCase().indexOf(this.query.toLowerCase()) > -1;
          })
        }
      ];
    }
  },
  methods: {
    clickHandler() {
      // event fired when clicking on the input
    },
    onSelected(item) {
      this.selected = item.item;
    },
    onInputChange(text) {
      // event fired when the input changes
      let firstLI = this.$el.getElementsByTagName("li")[0];
      firstLI.style.display = 'flex';
      /*if( this.$el.getElementsByTagName("input")[0].text === "") {
        firstLI.style.display = 'none';

        }*/

      console.log(text)
    },
    /**
     * This is what the <input/> value is set to when you are selecting a suggestion.
     */
    getSuggestionValue(suggestion) {
      return suggestion.item.name;
    },
    focusMe(e) {
      console.log(e) // FocusEvent
    }
  }
}
</script>

<style>
.demo {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

input {
  width: 260px;
  padding: 0.5rem;
}

ul {
  width: 100%;
  color: black;
  list-style: none;
  margin: 0;
  padding: 0.5rem 0 .5rem 0;
}
li {
  margin: 0 0 0 0;
  border-radius: 5px;
  padding: 0.75rem 0 0.75rem 0.75rem;
  display: none;
  align-items: center;
}
li:hover {
  cursor: pointer;
}

.autosuggest-container {
  display: flex;
  justify-content: center;
  width: 280px;
}

#autos {
  display: block !important;
}

#autosuggest { width: 100%; display: block;}
.autosuggest__results-item--highlighted {
  background-color: rgba(250, 205, 145, 0.75);
}
</style>



