import Image from "next/image";

export default function Home() {
  return (
    <div className="home flex items-center justify-center w-screen h-screen">
      <h1 className="w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 uppercase font-extrabold text-8xl tracking-tighter text-center" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>
        Reverse
      </h1>
    </div>
  );
}
