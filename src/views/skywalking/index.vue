<template>
  <div class="app-container">
    <div class="title">Skywalking上传</div>
    <el-button type="primary" @click="uploadErrorMessage()">手动上传</el-button>
  </div>
</template>

<script>
export default {
  methods: {
    uploadErrorMessage() {
      a = b + c
      console.log('手动上传')
    }
  }
}
</script>

<style scoped lang="scss">

</style>
