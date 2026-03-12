import type { CLICommand, State } from "src/state.js";


const helpMessageStarter = "Welcome to the Pokedex!\nUsage:\n\n";

export async function commandHelp(state: State): Promise<void> {
    let finalHelpMessage = helpMessageStarter;
    for (const [key, value] of Object.entries(state.registry)) {
        finalHelpMessage += `${value.name}: ${value.description}\n`;
    }

    console.log(finalHelpMessage);
    return;
};