<template>
  <div>
    <mdb-form-inline class="md-form">
      <mdbIcon icon="search" />
      <mdb-input type="text" placeholder="Search" aria-label="Search"/>
    </mdb-form-inline>
    <mdb-form-inline class="md-form active-pink active-pink-2">
      <mdbIcon icon="search" />
      <mdb-input type="text" placeholder="Search" aria-label="Search"/>
    </mdb-form-inline>
    <mdb-form-inline class="md-form active-purple active-purple-2">
      <mdbIcon icon="search" />
      <mdb-input type="text" placeholder="Search" aria-label="Search"/>
    </mdb-form-inline>
    <mdb-form-inline class="md-form active-cyan active-cyan-2 ">
      <mdbIcon icon="search" />
      <mdb-input type="text" placeholder="Search" aria-label="Search"/>
    </mdb-form-inline>
    <mdb-form-inline class="md-form active-pink-2">
      <mdb-input type="text" placeholder="Search" aria-label="Search"/>
      <mdbIcon icon="search" />
    </mdb-form-inline>
    <mdb-form-inline class="md-form active-purple-2">
      <mdb-input type="text" placeholder="Search" aria-label="Search"/>
      <mdbIcon icon="search" />
    </mdb-form-inline>
    <mdb-form-inline class="md-form active-cyan-2 ">
      <mdb-input type="text" placeholder="Search" aria-label="Search"/>
      <mdbIcon icon="search" />
    </mdb-form-inline>
  </div>
</template>

<script>
import { mdbIcon, mdbFormInline, mdbInput } from 'mdbvue';
export default {
  components: {
    mdbIcon,
    mdbFormInline,
    mdbInput
  }
}
</script>

<style>
.active-pink-2 input[type=text]:focus:not([readonly]) {
  border-bottom: 1px solid #f48fb1;
  box-shadow: 0 1px 0 0 #f48fb1;
}
.active-pink input[type=text] {
  border-bottom: 1px solid #f48fb1;
  box-shadow: 0 1px 0 0 #f48fb1;
}
.active-purple-2 input[type=text]:focus:not([readonly]) {
  border-bottom: 1px solid #ce93d8;
  box-shadow: 0 1px 0 0 #ce93d8;
}
.active-purple input[type=text] {
  border-bottom: 1px solid #ce93d8;
  box-shadow: 0 1px 0 0 #ce93d8;
}
.active-cyan-2 input[type=text]:focus:not([readonly]) {
  border-bottom: 1px solid #4dd0e1;
  box-shadow: 0 1px 0 0 #4dd0e1;
}
.active-cyan input[type=text] {
  border-bottom: 1px solid #4dd0e1;
  box-shadow: 0 1px 0 0 #4dd0e1;
}
.active-cyan .fa, .active-cyan-2 .fa {
  color: #4dd0e1;
}
.active-purple .fa, .active-purple-2 .fa {
  color: #ce93d8;
}
.active-pink .fa, .active-pink-2 .fa {
  color: #f48fb1;
}
</style>