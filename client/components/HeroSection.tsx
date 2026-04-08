import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Navbar } from "./Navbar";
import { a } from "vitest/dist/chunks/suite.d.FvehnV49.js";

function GetStartedButton() {
  return (
    <a href="#form">
    <button className="flex items-center gap-2 pl-[25px] pr-[6px] py-[6px] bg-white rounded-[24.808px] overflow-hidden hover:bg-white/90 transition-colors">
      <span className="text-[#454444] text-[16px] font-semibold font-urbanist leading-[21.5px]">
        Get Started
      </span>
      <div className="relative flex items-center justify-center flex-shrink-0 w-[30px] h-[30px]">
        <div className="absolute inset-0 rounded-full bg-[#E7E7E7]/60" />
        <svg
          className="relative z-10"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13.4747 8.93404L7.54387 14.8649L6.56933 13.8903L12.5002 7.95951H7.27278V6.5813H14.8529V14.1614H13.4747V8.93404Z"
            fill="#4C4C4C"
          />
        </svg>
      </div>
    </button>
    </a>
  );
}

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    if (window.innerWidth < 1024) return;

    const init = async () => {
      await document.fonts.load("bold 680px Poppins");

      const off = document.createElement("canvas");
      const SIZE = 550;
      off.width = SIZE;
      off.height = SIZE;
      const ctx = off.getContext("2d")!;
      ctx.fillStyle = "white";
      ctx.font = "bold 680px Poppins, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("B", SIZE / 2, SIZE / 2 + 20);

      const imageData = ctx.getImageData(0, 0, SIZE, SIZE).data;
      const step = 7;
      const scale = 0.44;
      const targets: number[] = [];
      const positions: number[] = [];

      for (let y = 0; y < SIZE; y += step) {
        for (let x = 0; x < SIZE; x += step) {
          const idx = (y * SIZE + x) * 4;
          if (imageData[idx + 3] > 128) {
            targets.push((x - SIZE / 2) * scale, (SIZE / 2 - y) * scale, 0);
            positions.push(
              (Math.random() - 0.5) * 600,
              (Math.random() - 0.5) * 600,
              (Math.random() - 0.5) * 400
            );
          }
        }
      }

      const getSize = () => ({ w: section.offsetWidth, h: section.offsetHeight });
      let { w, h } = getSize();

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.setSize(w, h);

      const HALF_H = (SIZE / 2) * scale * 1.05;
      const makeCamera = (W: number, H: number) => {
        const halfW = HALF_H * (W / H);
        return new THREE.OrthographicCamera(-halfW, halfW, HALF_H, -HALF_H, 0.1, 1000);
      };

      let camera = makeCamera(w, h);
      camera.position.z = 300;

      const scene = new THREE.Scene();
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("target", new THREE.Float32BufferAttribute(targets, 3));

      const mat = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 2.2,
        transparent: true,
        opacity: 0.4,
      });
      const pts = new THREE.Points(geo, mat);

      const setPtsPos = (W: number, H: number) => {
        const halfW = HALF_H * (W / H);
        pts.position.set(halfW * 0.35, -HALF_H * 0.25, 0);
      };
      setPtsPos(w, h);
      scene.add(pts);

      const mouse = { x: 9999, y: 9999 };
      const readPointer = (clientX: number, clientY: number) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
      };

      const onMouseMove = (e: MouseEvent) => readPointer(e.clientX, e.clientY);
      window.addEventListener("mousemove", onMouseMove);

      let raf: number;
      const animate = () => {
        raf = requestAnimationFrame(animate);

        const pos = geo.attributes.position as THREE.BufferAttribute;
        const tgt = geo.attributes.target as THREE.BufferAttribute;

        const halfW = HALF_H * (w / h);
        const mx = mouse.x * halfW - pts.position.x;
        const my = mouse.y * HALF_H - pts.position.y;

        for (let i = 0; i < pos.count; i++) {
          const k = i * 3;
          pos.array[k] += (tgt.array[k] - pos.array[k]) * 0.055;
          pos.array[k + 1] += (tgt.array[k + 1] - pos.array[k + 1]) * 0.055;
          pos.array[k + 2] += (tgt.array[k + 2] - pos.array[k + 2]) * 0.055;

          const dx = pos.array[k] - mx;
          const dy = pos.array[k + 1] - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 20) {
            const force = (20 - dist) / 20;
            pos.array[k] += dx * force * 0.8;
            pos.array[k + 1] += dy * force * 0.8;
          }
        }

        pos.needsUpdate = true;
        renderer.render(scene, camera);
      };
      animate();

      const onResize = () => {
        ({ w, h } = getSize());
        renderer.setSize(w, h);
        camera = makeCamera(w, h);
        camera.position.z = 300;
        setPtsPos(w, h);
      };
      window.addEventListener("resize", onResize);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("resize", onResize);
        renderer.dispose();
        geo.dispose();
        mat.dispose();
      };
    };

    let cleanup: (() => void) | undefined;
    init().then((fn) => {
      cleanup = fn;
    });

    return () => {
      cleanup?.();
    };
  }, []);

  return (
    <div
      className="relative w-full"
      style={{ overflowX: "hidden", overflowY: "hidden" }}
    >
      {/* Particle canvas — desktop only */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[5] pointer-events-none hidden lg:block"
        style={{ width: "100%", height: "100%" }}
      />

      <section
        ref={sectionRef}
        className="relative w-full flex flex-col
          rounded-b-[24px] sm:rounded-b-[36px] md:rounded-b-[56px] lg:rounded-b-[72px]
          bg-[#131313]
          min-h-[540px] sm:min-h-[620px] md:min-h-[700px] lg:min-h-[780px]"
        style={{ overflow: "hidden" }}
      >
        {/* Gradient blobs — clipped strictly inside section */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ overflow: "hidden" }}
        >
          {/* Orange blob top-left */}
          <div
            className="absolute rounded-full bg-[#D16421]"
            style={{
              width: "clamp(220px, 42vw, 600px)",
              height: "clamp(220px, 42vw, 606px)",
              left: "clamp(-300px, -21vw, -110px)",
              top: "clamp(-250px, -18vw, -100px)",
              filter: "blur(clamp(100px, 13vw, 194px))",
            }}
          />

          {/* Red blob top-left large */}
          <div
            className="absolute rounded-full bg-[#D1212B]"
            style={{
              width: "clamp(380px, 71vw, 1028px)",
              height: "clamp(380px, 71vw, 1021px)",
              left: "clamp(-261px, -18vw, -100px)",
              top: "clamp(-186px, -13vw, -70px)",
              filter: "blur(clamp(100px, 13vw, 194px))",
            }}
          />

          {/* Dark red blob bottom-right */}
          <div
            className="absolute rounded-full bg-[#94040C]"
            style={{
              width: "clamp(380px, 73vw, 1049px)",
              height: "clamp(380px, 73vw, 1049px)",
              right: "clamp(-436px, -30vw, -160px)",
              bottom: "clamp(-600px, -42vw, -240px)",
              filter: "blur(clamp(120px, 15vw, 218px))",
            }}
          />

          {/* Orange blob bottom-right small */}
          <div
            className="absolute rounded-full bg-[#D16421]"
            style={{
              width: "clamp(160px, 32vw, 460px)",
              height: "clamp(160px, 32vw, 465px)",
              right: "clamp(-150px, -10vw, -60px)",
              bottom: "clamp(-400px, -28vw, -150px)",
              filter: "blur(clamp(80px, 10vw, 149px))",
            }}
          />
        </div>

        {/* Navbar */}
        <Navbar />

        {/* Hero content */}
        <div
          className="relative z-10 flex flex-col w-full max-w-screen-2xl mx-auto
            px-5 sm:px-8 md:px-14 lg:px-[66px]
            pt-[100px] sm:pt-[140px] md:pt-[180px] lg:pt-[242px]
            pb-[56px] sm:pb-[68px] md:pb-[76px]"
        >
          <h1
            className="font-questrial text-white leading-[1.02]
              text-[40px] sm:text-[48px] md:text-[68px] lg:text-[88px] xl:text-[85px]
              max-w-[260px] sm:max-w-[360px] md:max-w-[460px] lg:max-w-[540px] xl:max-w-[564px]"
          >
            CONNECTING BRANDS TO GROWTH
          </h1>

          <div
            className="mt-5 sm:mt-6 md:mt-7 lg:mt-8 flex flex-col gap-[10px]
              max-w-[300px] sm:max-w-[360px] md:max-w-[400px] lg:max-w-[439px]"
          >
            <p
              className="font-poppins font-medium text-white leading-normal
                text-[16px] sm:text-[19px] md:text-[21px] lg:text-[24px]"
            >
             Shaping Campaigns That Make Brands Grow Faster
            </p>
            {/* <p
              className="font-poppins font-normal text-white/80 leading-relaxed
                text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px]"
            >
              From data to delivery, we build brands that connect and convert.
            </p> */}
            <div className="mt-2">
              <GetStartedButton />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}