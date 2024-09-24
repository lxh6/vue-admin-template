<template>
  <div class="app-container">
    <div class="canvas-wrap">
      <img ref="baseImage" :src="imgSrc" class="base-image" @load="initImageSuccess">
      <canvas
        ref="imgCanvas"
        :width="canvasWidth"
        :height="canvasHeight"
        class="area-canvas"
        @click="clickCanvas"
      />
    </div>
  </div>
</template>

<script>
import BaseImage from '@/assets/images/demo.png'

export default {
  data() {
    return {
      drawingPoints: [],
      imgWidth: 0,
      imgHeight: 0,
      canvasWidth: 0,
      canvasHeight: 0,
      imgSrc: BaseImage,
      init: false,
      imgCanvasCtx: null
    }
  },
  mounted() {
  },
  methods: {
    initImageSuccess() {
      console.log('图片加载完成')
      this.imgWidth = this.$refs.baseImage.width
      this.imgHeight = this.$refs.baseImage.height
      this.canvasWidth = this.imgWidth
      this.canvasHeight = this.imgHeight
      this.$refs.imgCanvas.width = this.canvasWidth
      this.$refs.imgCanvas.height = this.canvasHeight
      const canvas = this.$refs.imgCanvas
      this.imgCanvasCtx = canvas.getContext('2d')
    },

    clickCanvas(e) {
      console.log('点击canvas', e, e.offsetX, e.layerX)
      if (e.offsetX || e.layerX) {
        const pointX = e.offsetX === undefined ? e.layerX : e.offsetX
        const pointY = e.offsetY === undefined ? e.layerY : e.offsetY
        const lastPoint = this.drawingPoints[this.drawingPoints.length - 1] || []
        if (lastPoint[0] !== pointX || lastPoint[1] !== pointY) {
          this.drawingPoints.push([pointX, pointY])
          console.log('points', this.drawingPoints)
          this.draw()
        }
      }
    },

    draw() {
      const drawCtx = this.imgCanvasCtx
      // 绘制
      drawCtx.clearRect(0, 0, this.canvasWidth, this.canvasHeight)

      // 绘制点
      drawCtx.fillStyle = 'blue'
      this.drawingPoints.forEach((item, i) => {
        drawCtx.beginPath()
        drawCtx.arc(...item, 6, 0, 180)
        drawCtx.fill() //填充
      })

      // 绘制动态区域
      drawCtx.save()
      drawCtx.beginPath()
      this.drawingPoints.forEach((item, i) => {
        drawCtx.lineTo(...item)
      })
      // drawCtx.lineTo(pointX, pointY)
      drawCtx.lineWidth = '3'
      drawCtx.strokeStyle = 'blue'
      drawCtx.fillStyle = 'rgba(255, 0, 0, 0.3)'
      drawCtx.stroke()
      drawCtx.fill() // 填充
    }
  }
}
</script>

<style scoped lang="scss">
.app-container {
  padding: 20px;

  .canvas-wrap {
    position: relative;

    .area-canvas {
      position: absolute;
      left: 0;
      top: 0;
    }

    .base-image {
      width: 1200px;
      height: auto;
    }
  }
}
</style>
