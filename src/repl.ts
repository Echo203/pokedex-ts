import { createInterface } from "node:readline";
import { commandExit } from "./commands/command_exit.js";
import { getCommands } from "./commands.js";


export function cleanInput(input: string): string[] {
    const tokens = input.trim().split(" ");
    const filteredToken = tokens.filter(el => el.length !== 0);
    const cleanedInput = filteredToken.map(el => el.toLowerCase())
    return cleanedInput;
}

export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex >"
    });

    rl.prompt();

    rl.on("line", line => {
        const input: string[] = cleanInput(line);
        if (input.length === 0) {
            rl.prompt();
            return;
        }

        // Get command from input
        const command = input[0]

        // Get registry of commands
        const registry = getCommands();

        // Verify if command exist and handle call to it
        if (command in registry) {
            try {
                registry[command].callback(registry);
            } catch (err: unknown) {
                if (err instanceof Error) {
                    console.log(err.message);
                }
                else {
                    console.log(err)
                }
            }
        }
        else {
            console.log("Unknown command");
        }

        rl.prompt();
    })

}