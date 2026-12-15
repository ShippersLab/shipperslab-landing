import { FRAGMENT_SHADER, VERTEX_SHADER } from "@/components/sections/services/shader/fragment";

const MAX_PIXEL_RATIO = 2;
const TIME_SCALE = -0.67;
const STILL_SECONDS = 8;
const FRAME_MS = 1000 / 30;

const PALETTE = [
  [0.89, 0.23, 0.08],
  [0.996, 0.337, 0.204],
  [1.0, 0.58, 0.47],
  [1.0, 0.84, 0.79],
];

const COLORS = new Float32Array([...PALETTE, ...PALETTE].flat());

const SETTINGS = {
  u_shape: [1.32, 0.49, 0.84, 0.01],
  u_surface: [1.73, 1.08, 0, 1],
  u_finish: [0, 0, 0.04, 0.14],
  u_space: [-0.13, 0.05, 0, 0],
  u_cursor: [0, 3, 0.54, 0.56],
} as const;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function createProgram(gl: WebGLRenderingContext) {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export function createRenderer(host: HTMLElement, seed: number) {
  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 size-full";
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  const program = gl ? createProgram(gl) : null;
  if (!gl || !program) return undefined;
  host.appendChild(canvas);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform3fv(uniform("u_colors[0]"), COLORS);
  for (const [name, value] of Object.entries(SETTINGS))
    gl.uniform4f(uniform(name), ...(value as [number, number, number, number]));
  gl.uniform4f(uniform("u_transform"), 4984 + seed * 13, 3.37 + seed, 0.4, 1);
  const scene = uniform("u_scene");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = performance.now() - seed * 4000;
  let frame = 0;
  let visible = false;

  const draw = () => {
    const seconds = reduce ? STILL_SECONDS : (performance.now() - start) / 1000;
    gl.uniform4f(scene, canvas.width, canvas.height, seconds * TIME_SCALE, PALETTE.length);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let drawnAt = 0;
  const tick = (now: number) => {
    if (now - drawnAt >= FRAME_MS) {
      drawnAt = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  };

  const sync = () => {
    cancelAnimationFrame(frame);
    if (!reduce && visible && !document.hidden) frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
    canvas.width = Math.max(1, Math.round(host.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(host.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  };

  const sizeObserver = new ResizeObserver(resize);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  sizeObserver.observe(host);
  viewObserver.observe(host);
  document.addEventListener("visibilitychange", sync);

  return () => {
    cancelAnimationFrame(frame);
    sizeObserver.disconnect();
    viewObserver.disconnect();
    document.removeEventListener("visibilitychange", sync);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
}
