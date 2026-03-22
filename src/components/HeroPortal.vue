// filepath: c:\Users\Usuario\Desktop\Proyectos\animai\src\components\HeroPortal.vue
<template>
  <section class="portal">
    <div ref="sphere" class="sphere"></div>
    <div ref="overlay" class="overlay"></div>
    <canvas ref="canvas" class="pixelCanvas"></canvas>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { setActivePinia } from 'pinia'
import { pinia } from '../plugins/pinia'
import { usePortalStore } from '../features/portal/stores/portalStore'
import { usePortalCanvas } from '../features/portal/canvas/usePortalCanvas'
import { usePortalAnimation } from '../features/portal/animation/usePortalAnimation'

setActivePinia(pinia)

const sphere = ref(null)
const overlay = ref(null)
const canvas = ref(null)
const store = usePortalStore()

onMounted(() => {
  const canvasAPI = usePortalCanvas(canvas, 8) // tamañoPixel = 8
  canvasAPI.init()
  canvasAPI.loadImage('/final.jpeg')

  const animation = usePortalAnimation({
    sphere,
    overlay,
    canvas,
    canvasAPI,
    store
  })
  animation.init()
})
</script>

<style scoped>
.pixelCanvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 10;
  background: transparent;
  opacity: 0;
}

.portal {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: black;
  perspective: 1200px;
}

.sphere {
  position: absolute;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #ffffff, #222);
  transform: translate(-50%, -50%);
  will-change: transform, filter;
  box-shadow: 0 0 40px rgba(255, 255, 255, 0.2);
  top: 50%;
  left: 50%;
}

.overlay {
  position: absolute;
  width: 50px;
  height: 50px;
  background: transparent;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(0);
  opacity: 0;
}
</style>