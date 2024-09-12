<template>
  <div class="app-container">
    <el-form label-width="80px" :model="form">
      <el-form-item label="A">
        <el-input v-model="form.value1" />
      </el-form-item>
      <el-form-item label="B">
        <el-input v-model="form.value2" />
      </el-form-item>
      <el-form-item label="A+B =">
        {{ result }}
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="send()">计算</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { ipcRenderer } from 'electron'
import DllFunc from '@/dll/index'

export default {
  data() {
    return {
      form: {
        value1: null,
        value2: null
      },
      result: 0
    }
  },
  methods: {
    async send() {
      const { value1, value2 } = this.form
      const params = {
        a: Number(value1),
        b: Number(value2)
      }
      DllFunc(params, (error, res) => {
        if (error) {
          console.error('DLL失败', error)
        } else {
          console.log('DLL成功', res)
          this.result = res.result
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.app-container {
  padding: 20px;
}
</style>
