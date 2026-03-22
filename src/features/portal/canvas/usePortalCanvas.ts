export function usePortalCanvas(canvasRef: any, tamañoPixel: number = 8) {
  let ctx: CanvasRenderingContext2D | null = null;
  let width: number = 0;
  let height: number = 0;
  let grid: number[] = [];
  let cols: number = 0;
  let rows: number = 0;
  let targetImage: string[] = [];

  function init() {
    const canvas = canvasRef.value;
    ctx = canvas.getContext('2d');
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    cols = Math.floor(width / tamañoPixel);
    rows = Math.floor(height / tamañoPixel);
    grid = Array.from({ length: cols * rows }, () => Math.random());
  }

  function loadImage(src: string) {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      if (!tempCtx) return;
      tempCanvas.width = cols;
      tempCanvas.height = rows;
      tempCtx.drawImage(img, 0, 0, cols, rows);
      const data = tempCtx.getImageData(0, 0, cols, rows).data;
      targetImage = [];
      for (let i = 0; i < cols * rows; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        targetImage.push(`rgb(${r}, ${g}, ${b})`);
      }
    };
    img.onerror = () => console.error('Error cargando imagen:', src);
  }

  function draw(progreso: number) {
    if (!ctx) return;
    ctx!.fillStyle = 'black'; // Agrega ! para aserción no-null
    ctx!.fillRect(0, 0, width, height);
    grid.forEach((value, i) => {
      const x = (i % cols) * tamañoPixel;
      const y = Math.floor(i / cols) * tamañoPixel;
      const visible = value > progreso;
      ctx!.fillStyle = visible ? 'white' : 'black';
      ctx!.fillRect(x, y, tamañoPixel, tamañoPixel);
    });
  }

  function drawGlitch(intensidad: number) {
    if (!ctx) return;
    ctx!.fillRect(0, 0, width, height); // Agrega !
    grid.forEach((_, i) => {
      const x = (i % cols) * tamañoPixel;
      const y = Math.floor(i / cols) * tamañoPixel;
      const glitchProb = intensidad;
      if (Math.random() < glitchProb * 1.5) {
        const r = Math.floor(Math.random() * 255);
        const g = Math.floor(Math.random() * 255);
        const b = Math.floor(Math.random() * 255);
        ctx!.fillStyle = `rgb(${r}, ${g}, ${b})`;
      } else {
        ctx!.fillStyle = 'black';
      }
      ctx!.fillRect(x, y, tamañoPixel, tamañoPixel);
    });
  }

  function drawReveal(progreso: number) {
    if (!ctx || !targetImage.length) return;
    ctx!.fillRect(0, 0, width, height); // Agrega !
    grid.forEach((_, i) => {
      const x = (i % cols) * tamañoPixel;
      const y = Math.floor(i / cols) * tamañoPixel;
      const cx = cols / 2;
      const cy = rows / 2;
      const px = i % cols;
      const py = Math.floor(i / cols);
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = Math.sqrt(cx * cx + cy * cy);
      const normalized = dist / maxDist;
      const mezcla = normalized;
      if (mezcla > progreso) {
        const r = Math.random() * 255;
        const g = Math.random() * 255;
        const b = Math.random() * 255;
        ctx!.fillStyle = `rgb(${r}, ${g}, ${b})`;
      } else {
        ctx!.fillStyle = targetImage[i] || 'black';
      }
      ctx!.fillRect(x, y, tamañoPixel, tamañoPixel);
    });
  }

  return {
    init,
    loadImage,
    draw,
    drawGlitch,
    drawReveal
  };
}