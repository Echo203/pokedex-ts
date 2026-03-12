import { off } from "cluster";
import type { CLICommand } from "src/commands.js";

const helpMessageStarter = "Welcome to the Pokedex!\nUsage:\n\n";

export function commandHelp(registry: Record<string, CLICommand>): void {
    let finalHelpMessage = helpMessageStarter;
    for (const [key, value] of Object.entries(registry)) {
        finalHelpMessage += `${value.name}: ${value.description}\n`;
    }

    console.log(finalHelpMessage);
    return;
};