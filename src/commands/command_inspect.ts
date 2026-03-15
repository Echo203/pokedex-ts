import type { State } from "src/state.js";

export async function commandInspect(state: State, pokemon: string): Promise<void> {
    if (!pokemon) {
        throw new Error("You need to provide the name of a pokemon");
    }
    if (!(pokemon in state.pokedex)) {
        console.log(`you have not caught that pokemon`);
        return;
    }

    const pokemonData = await state.PokeAPI.fetchPokemon(pokemon);
    console.log(`Name: ${pokemonData.name}`)
    console.log(`Weight: ${pokemonData.weight}`)
    console.log(`Height: ${pokemonData.height}`)
    console.log(`Stats:`)
    pokemonData.stats.forEach(stat => console.log(`  - ${stat.stat.name}: ${stat.base_stat}`))
    console.log(`Types:`)
    pokemonData.types.forEach(type => console.log(`  - ${type.type.name}`))
};