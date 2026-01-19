import { useState } from "react"
import { fetchPokemon } from "./services/fetch-pokemon"

export default function App() {
  const [pokemonName, setPokemonName] = useState<{ name: string, url: string }[]>([])






  return (

    <main className="bg-pink-light">
      <div className="flex gap-2">
        <input type="text" placeholder="Digite o nome do pokemon" className="w-50 border border-b-pink-dark"></input>
        <button className="w-20 bg-pink-dark cursor-pointer" type="button" onClick={() => fetchPokemon()}>
          Buscar
        </button>
      </div>
    </main>
  )
}

