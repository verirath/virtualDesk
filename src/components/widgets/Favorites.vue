<template>

  <div class="grid-stack-item">
    <div class="custom-grid-stack-item-content">
      <div>
      <b-container fluid class="Row">
        <b-row >
          <b-col style="font-family:'Share Tech Mono', monospace; size: 20px ">Favorites</b-col>
        </b-row>
        <br>
        <b-row >
          <b-col class="favorite">
            <img src="../../assets/discord.png" alt="Discord" height="27px" width="33px" @click="startDiscord()"/>
          </b-col>
          <b-col class="favorite">
            <img class="Picture" src="../../assets/chrome.png" alt="Chrome" height="30px" width="30px" @click="startChrome()"/>
          </b-col>
          <b-col class="favorite">
            <img class="Picture" src="../../assets/IntelliJ_IDEA_Icon.svg.png" alt="IntelliJ" height="30px" width="30px" @click="startIntellij()"/>
          </b-col>
          <b-col class="favorite">
            <img class="Picture" src="../../assets/Word-logo.svg.png" alt="Microsoft-Word" height="26px" width="30px" @click="startWord()"/>
          </b-col>
          <b-col class="favorite">
            <img class="Picture" src="../../assets/spotify.png" alt="Spotify" height="25px" width="80px" @click="startSpotify()"/>
          </b-col>
        </b-row>
        <br>
        <SearchBarWidget></SearchBarWidget>
        <br>
        </b-container>

      </div>
    </div>
  </div>
</template>

<script>
import SearchBarWidget from "./Search-bar";
import favoritesProgramPaths from '../../utils/favoritesProgramPaths.json';

export default {
  name: "Favorites",
  components: {SearchBarWidget},
  methods: {
    startWord: function() {
      this.axios
          .get('http://127.0.0.1:3000/favorites/startProgram', {
            headers: {
              "Path": favoritesProgramPaths.wordPath,
            }
          })
    },
    startIntellij: function() {
      this.axios
          .get('http://127.0.0.1:3000/favorites/startProgram', {
            headers: {
              "Path": favoritesProgramPaths.intellijPath,
            }
          })
    },
    startSpotify: function() {
      this.axios
          .get('http://127.0.0.1:3000/favorites/startProgram', {
            headers: {
              "Path": favoritesProgramPaths.spotifyPath,
            }
          })
    },
    startChrome: function() {
      this.axios
          .get('http://127.0.0.1:3000/favorites/startProgram', {
            headers: {
              "Path": favoritesProgramPaths.chromePath,
            }
          })
    },
    startDiscord: function() {
      this.axios
          .get('http://127.0.0.1:3000/favorites/startProgram', {
            headers: {
              "Path": favoritesProgramPaths.discordPath,
            }
          })
    }
  }
}
</script>

<style scoped>

.Row:first-of-type {
  border: solid black 1px;
  width: 500px;
  background-color: rgba(250, 205 , 145, 0.59);
}
.favorite:hover {
  background-color: rgba(250, 205, 145, 0.75);
}

</style>