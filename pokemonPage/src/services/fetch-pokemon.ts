import { pokemonConfig } from "../utils/pokemon-config";

export async function fetchPokemon(pokemonName: string) {
    const get = await fetch(`${pokemonConfig.baseURL}pokemon/${pokemonName}`, {
        method: 'GET',
        headers: {
            "Content-type": "application/json",
        }
    })
    if (!get.ok) {
        throw new Error("Não foi possível buscar o pokemon")
    }
    const data = await get.json()

    return data;
}
