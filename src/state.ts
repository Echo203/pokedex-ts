import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import type { PokemonDetails } from "./pokeapi.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
}

export type State = {
    registry: Record<string, CLICommand>,
    rl: Interface,
    PokeAPI: PokeAPI,
    nextLocationsURL: string,
    prevLocationsURL: string,
    pokedex: Record<string, PokemonDetails>,
}

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex >"
    });

    // Get registry of commands
    const registry = getCommands();

    // Init PokeAPI class
    const pokeApi = new PokeAPI();

    const state = {
        registry: registry,
        rl: rl,
        PokeAPI: pokeApi,
        nextLocationsURL: '',
        prevLocationsURL: '',
        pokedex: {}
    }

    return state;
}