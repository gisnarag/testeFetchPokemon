import { pokemonConfig } from "./pokemon-config";

export async function fetchPokemon() {
    const get = await fetch(`${pokemonConfig.baseURL}`, {
        method: 'GET',
        headers: {
            "Content-type": "application/json",
        }
    })
    if (!get.ok) {
        throw new Error("Não foi possível buscar o pokemon")
    }
    const data = await get.json()
    console.log(data)
    return data;
}