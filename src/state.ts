import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State) => void;
}

export type State = {
    registry: Record<string, CLICommand>,
    rl: Interface
}

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex >"
    });

    // Get registry of commands
    const registry = getCommands();

    const state = {
        registry: registry,
        rl: rl
    }

    return state;
}