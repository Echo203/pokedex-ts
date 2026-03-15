import type { CLICommand, State } from "src/state.js";

export async function commandExplore(state: State, location: string): Promise<void> {
    // return new Promise((resolve) => resolve())
    if (!location) {
        throw new Error("You need to pass location or id");
    }

    const data = await state.PokeAPI.fetchLocation(location);
    console.log(`Exploring ${location}...`);
    console.log("Found Pokemon:")
    data.pokemon_encounters.forEach(encounter => console.log(`- ${encounter.pokemon.name}`))
};