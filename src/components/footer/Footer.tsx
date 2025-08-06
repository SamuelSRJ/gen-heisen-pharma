import React from 'react'

function Footer() {

  const data = new Date().getFullYear()

  return (
    <>
      <div className="flex justify-center bg-[#1E1E1E] text-white">
        <div className="container flex flex-col items-center py-4">
          <p className="text-xl font-bold">
            HeisenPharma | Copyright: {data}
          </p>
          <p className="text-lg">
            Acesse nossas redes sociais
          </p>
          <div className="flex gap-2">
            <a href="https://www.linkedin.com/in/samuelssrj/" target="_blank">Linkedin</a>
            <a href="https://www.instagram.com/" target="_blank">Instagram</a>
            <a href="https://www.facebook.com/" target="_blank">Facebook</a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer