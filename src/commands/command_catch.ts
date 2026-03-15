import type { State } from "src/state.js";

export async function commandCatch(state: State, pokemon: string): Promise<void> {
    // return new Promise((resolve) => resolve())
    if (!pokemon) {
        throw new Error("You need to provide the name of a pokemon");
    }

    console.log(`Throwing a Pokeball at ${pokemon}...`);
    const data = await state.PokeAPI.fetchPokemon(pokemon);
    const isCaught = Math.random() > 0.5 ? true : false;
    console.log(isCaught ? `${pokemon} was caught!` : `${pokemon} escaped!`);
    if (isCaught) {
        state.pokedex[pokemon] = data;
    }
};