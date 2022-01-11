<template>
  <div>
    <mdb-form-inline class="md-form">
      <mdb-container>
        <mdb-row>
          <mdb-col col="1">
            <b-icon icon="search" aria-hidden="true">
            </b-icon>
          </mdb-col>
          <mdb-col col="4">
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
</style>