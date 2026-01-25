import React from "react";
import { fetchPokemon } from "./services/fetch-pokemon";
import Text from "./components/text";
import IconFire from "./assets/fire.svg?react";
import Icon from "./components/icon";

export default function App() {
  const [pokemonName, setPokemonName] = React.useState("");
  const [pokeDataName, setPokeDataName] = React.useState("");
  const [pokemonAbilities, setPokemonAbilities] = React.useState<string[]>([]);
  const [pokeImage, setPokeImage] = React.useState("");

  function handleInputValue(e: React.ChangeEvent<HTMLInputElement>) {
    const inputValue = e.target.value

    setPokemonName(inputValue.toLowerCase())
  }

  interface Ability {
    ability: {
      name: string;
      url: string;
    };
  }

  async function handlePokemonName(pokemonName: string) {
    try {
      const data = await fetchPokemon(pokemonName)
      const pokeName = data.name;
      setPokeDataName(pokeName);
      const abilities = data.abilities.map((result: Ability) => result.ability.name)
      setPokemonAbilities(abilities);
      const pokeImage = data.sprites.front_default;
      setPokeImage(pokeImage);

    } catch (error) {
      alert("Hmm... Esse Pokémon ainda não entrou na Pokédex. Confirme o nome e tente de novo!")
    }
  }

  return (
    <main className="bg-gray-800 flex flex-col justify-items-start pt-15 items-center min-h-screen">

      <div className="bg-gray-700 flex flex-col items-center justify-center p-5 gap-5 w-190 border rounded-md border-yellow">
        <div className="flex items-center justify-center gap-2">
          <Icon svg={IconFire} />
          <Text as="h1" variant="body-md-bold" className="font-game">Digite o nome do seu Pokémon e descubra suas habilidades secretas!</Text>
          <Icon svg={IconFire} />
        </div>

        <div>
          <input
            type="text"
            placeholder="Digite o nome do pokemon"
            className="w-80 border border-yellow focus:outline-none p-2 rounded-md mr-2 text-yellow-light"
            onChange={handleInputValue}></input>
          <button
            onClick={() => handlePokemonName(pokemonName)}
            className="w-25 h-8 bg-yellow hover:bg-yellow-dark cursor-pointer rounded-full text-gray-800 ml-3" type="button"
          >
            Buscar
          </button>
        </div>
      </div>

      <div className="flex mt-10 items-center justify-around w-250">
        <div className="border border-yellow-dark rounded-md w-130 h-80">
          <Text as="h2" variant="body-sm-bold" className="font-game flex justify-center mt-10">
            Veja os truques que seu Pokémon guarda para a batalha…
          </Text>

          <Text as="p" variant="body-sm-bold" textColor="secondary" className="font-game flex justify-center mt-5">
            {pokeDataName}
          </Text>

          <ul>{pokemonAbilities.map(pokeAbility =>
            <Text as="li" key={pokeAbility} className="text-center mt-10">{pokeAbility}</Text>)}
          </ul>
        </div>

        <div className=" flex flex-col items-center justify-center border border-yellow-dark rounded-md w-70 h-60">
          <Text className="font-game flex justify-center" variant="body-sm-bold">Quem é esse Pokémon?</Text>
          <img src={pokeImage} alt={pokeDataName} className="mt-5" />
        </div>
      </div>
    </main>
  )
}

/* Exemplo visual do retorno da API Poke ->

{
  "id": 25,
  "name": "pikachu",
  "abilities": [
    { "ability": { "name": "static", "url": "..." }, "is_hidden": false },
    { "ability": { "name": "lightning-rod", "url": "..." }, "is_hidden": true }
  ],
  "sprites": {
    "front_default": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    "other": { ... }
  }
}

*/