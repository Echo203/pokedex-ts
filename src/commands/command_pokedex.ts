import type { State } from "src/state.js";

export async function commandPokedex(state: State, pokemon: string): Promise<void> {
    const pokedexData: string[] = Object.keys(state.pokedex);
    if (pokedexData.length === 0) {
        throw new Error("You have not yet caught a single pokemon");
    }
    pokedexData.forEach(key => console.log(state.pokedex[key].name));
};