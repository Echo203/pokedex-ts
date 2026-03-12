import { commandExit } from "./commands/command_exit.js";
import { commandHelp } from "./commands/command_help.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit
        },
        help: {
            name: "help",
            description: "Display a help message",
            callback: commandHelp
        }
    }
}
