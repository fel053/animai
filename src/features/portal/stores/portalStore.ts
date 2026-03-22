import { defineStore } from 'pinia'

export const usePortalStore = defineStore('portal', () => {
  const radio = 300
  const vueltas = 17
  const duracion = 12
  const escalaFinal = 0.04
  const profundidad = 1000
  const organicidad = 0.15
  const blurMax = 3

  return {
    radio,
    vueltas,
    duracion,
    escalaFinal,
    profundidad,
    organicidad,
    blurMax
  }
})