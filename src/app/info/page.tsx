import React from 'react'

const Info = () => {
  return (
    <div className="info flex items-center justify-center w-screen h-screen bg-red-200">
        <h1 className="w-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 uppercase font-extrabold text-8xl tracking-tighter text-center" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}>
            Info
        </h1>
    </div>
  )
}

export default Info