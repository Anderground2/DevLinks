import {Link} from "react-router-dom"


export function ErrorPage() {
  return (
    <div className="flex flex-col w-full h-screen py-4 items-center justify-center text-center text-white gap-4">
      <h1 className="text-6xl font-bold mb-2">404</h1>
      <h1 className="text-4xl font-bold mb-4">Página não encontrada</h1>
      <p className="italic text-1xl mb-4">A página que vocês procurava nao foi encontrada!</p>
      <Link className="text-white bg-zinc-800 hover:bg-zinc-700 transition-all py-2 px-4 rounded-lg font-bold" to="/">Voltar para Home</Link>
    </div>
  )
}