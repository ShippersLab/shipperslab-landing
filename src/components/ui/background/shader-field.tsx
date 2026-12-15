"use client";

import { useEffect, useRef } from "react";

import { MESH_DRIFT_FRAGMENT } from "@/components/ui/background/mesh-drift-fragment";
import { whenNearViewport } from "@/lib/animation/when-near";
import { cn } from "@/lib/utils";

const VERTEX_SOURCE = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

const MAX_COLORS = 8;
const DPR_CAP = 2;
type Vec4 = [number, number, number, number];

type Preset = {
  shape: Vec4;
  surface: Vec4;
  finish: Vec4;
  transform: Vec4;
  space: Vec4;
  speed: number;
};

const PRESETS: Record<"bands" | "silk", Preset> = {
  bands: {
    shape: [1.9, 0.1, 0.47, 0.04],
    surface: [1.54, 1, 0, 1],
    finish: [0, 0, 0.002, 0.06],
    transform: [4012, 5.65, 0.12, 0],
    space: [0.11, -0.19, 0, 0],
    speed: -0.73,
  },
  silk: {
    shape: [1.3, 0.1, 0.62, 0.3],
    surface: [2.2, 1, 0.02, 0.95],
    finish: [0, 0, 0.002, 0.12],
    transform: [1337, 2.35, 0.2, 0],
    space: [-0.2, 0.12, 0, 0],
    speed: -0.35,
  },
};
const CURSOR: Vec4 = [0, 2, 0.65, 0.46];

type ShaderFieldProps = {
  colors: readonly string[];
  preset?: keyof typeof PRESETS;
  className?: string;
};

function toRgb(hex: string) {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

function packColors(colors: readonly string[]) {
  const data = new Float32Array(MAX_COLORS * 3);
  colors.slice(0, MAX_COLORS).forEach((color, index) => data.set(toRgb(color), index * 3));
  return data;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function startShaderField(
  canvas: HTMLCanvasElement,
  colors: readonly string[],
  preset: keyof typeof PRESETS,
) {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
  if (!gl) return undefined;

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SOURCE);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, MESH_DRIFT_FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return undefined;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, "a_position");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform3fv(uniform("u_colors[0]"), packColors(colors));
  const packed = PRESETS[preset];
  gl.uniform4f(uniform("u_shape"), ...packed.shape);
  gl.uniform4f(uniform("u_surface"), ...packed.surface);
  gl.uniform4f(uniform("u_finish"), ...packed.finish);
  gl.uniform4f(uniform("u_transform"), ...packed.transform);
  gl.uniform4f(uniform("u_space"), ...packed.space);
  gl.uniform4f(uniform("u_cursor"), ...CURSOR);
  const scene = uniform("u_scene");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  let visible = true;

  const draw = (now: number) => {
    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform4f(scene, width, height, (now / 1000) * packed.speed, colors.length);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduce && visible) frame = requestAnimationFrame(draw);
  };

  const start = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  };
  const update = () => {
    visible = document.visibilityState === "visible" && inView;
    if (visible) start();
    else cancelAnimationFrame(frame);
  };

  let inView = true;
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    update();
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", update);
  start();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", update);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

export function ShaderField({ colors, preset = "bands", className }: ShaderFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    return whenNearViewport(canvas, () => startShaderField(canvas, colors, preset));
  }, [colors, preset]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("block size-full", className)} />;
}
