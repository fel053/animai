import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

export function usePortalAnimation({
  sphere,
  overlay,
  canvas,
  canvasAPI,
  store,
}: {
  sphere: any;
  overlay: any;
  canvas: any;
  canvasAPI: any;
  store: { radio: number; vueltas: number; escalaFinal: number; profundidad: number; organicidad: number; blurMax: number };
}) {
  function init() {
    const {
      radio,
      vueltas,
      escalaFinal,
      profundidad,
      organicidad,
      blurMax
    } = store;

    const path = generarEspiralOrganica(radio, vueltas, organicidad);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".portal",
        start: "top top",
        end: "+=6000",
        scrub: true,
        pin: true,
      },
    });

    let modo: string = "desintegracion"; // Tipo explícito

    // Espiral + profundidad (eliminadas curviness y alignOrigin; z cambiado a transform)
    tl.to(sphere.value, {
      motionPath: {
        path,
        autoRotate: false,
        align: "self",
      },
      scale: escalaFinal,
      transform: `translateZ(${profundidad}px)`, // Reemplaza z
      filter: `blur(${blurMax}px)`,
      ease: "none",
    });

    // Fade al final
    tl.to(sphere.value, {
      opacity: 0,
    }, 0.5);

    // Oscurecer fondo
    tl.to("body", {
      backgroundColor: "#000",
    }, 0);

    // portal abre
    tl.to(overlay.value, {
      scale: 20,
      opacity: 1,
      ease: "power4.in",
    }, 0.6);

    // 💥 FLASH BLANCO
    tl.to("body", {
      backgroundColor: "#fff",
      duration: 0.15,
    }, 0.6);

    // activar canvas
    tl.set(canvas.value, {
      opacity: 1,
    }, 0.65);

    // 💥 desintegración
    tl.to(
      {},
      {
        duration: 0.15,
        onUpdate: function () {
          const progreso = this.progress();
          if (modo === "desintegracion") {
            canvasAPI.draw(progreso);
          }
        },
      },
      0.65
    );

    tl.call(() => {modo = "glitch"}, undefined, 0.8); // null es válido para params

    tl.to(
      {},
      {
        duration: 0.1,
        onUpdate: function () {
          const progreso = this.progress();
          if (modo === "glitch") {
            canvasAPI.drawGlitch(progreso);
          }
        },
      },
      0.8
    );

    tl.call(() => {modo = "reveal"}, undefined, 0.92);

    tl.to(
      {},
      {
        duration: 0.3,
        onUpdate: function () {
          const progreso = this.progress();
          if (modo === "reveal") {
            canvasAPI.drawReveal(progreso);
          }
        },
      },
      0.92
    );
  }

  function generarEspiralOrganica(radioInicial: number, vueltas: number, organicidad: number): { x: number; y: number }[] {
    const puntos: { x: number; y: number }[] = [];
    const pasos = 140;
    for (let i = 0; i < pasos; i++) {
      const t = i / pasos;
      const angulo = t * Math.PI * 2 * vueltas;
      const ruido = Math.sin(i * 0.3) * organicidad * 80;
      const radio = radioInicial * (1 - t) + ruido;
      const x = Math.cos(angulo) * radio;
      const y = Math.sin(angulo) * radio;
      puntos.push({ x, y });
    }
    return puntos;
  }

  return { init };
}