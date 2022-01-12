<template>
  <div>
    <mdb-form-inline class="md-form">
      <mdb-container>
        <mdb-row>
          <mdb-col col="1">
            <b-icon icon="search">
            </b-icon>
          </mdb-col>
          <mdb-col col="4" class = "active-black">
            <mdb-input type="text" placeholder="Search" aria-label="Search" class="mr-sm-2">
            </mdb-input>
          </mdb-col>
        </mdb-row>
      </mdb-container>
    </mdb-form-inline>
  </div>
</template>

<script>
import { mdbFormInline, mdbInput, mdbContainer, mdbRow, mdbCol } from 'mdbvue';
export default {
  name: "searchBarWidget",
  components: {
    mdbFormInline,
    mdbInput,mdbContainer, mdbRow, mdbCol
  }
}
</script>

<style>
.active-black input[type=text]:focus:not([readonly]) {
  border: 1px solid dimgrey;
  box-shadow: 0 1px 0 0 #ffffff;
}
</style>



