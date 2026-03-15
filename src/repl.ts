import { createInterface } from "node:readline";
import { commandExit } from "./commands/command_exit.js";
import { getCommands } from "./commands.js";
import { State } from "./state.js";


export function cleanInput(input: string): string[] {
    const tokens = input.trim().split(" ");
    const filteredToken = tokens.filter(el => el.length !== 0);
    const cleanedInput = filteredToken.map(el => el.toLowerCase())
    return cleanedInput;
}

export async function startREPL(state: State) {

    state.rl.prompt();

    state.rl.on("line", async line => {
        const input: string[] = cleanInput(line);
        if (input.length === 0) {
            state.rl.prompt();
            return;
        }

        // Get  and arguments from input
        const [command, ...args] = input;

        // Verify if command exist and handle call to it
        if (command in state.registry) {
            try {
                await state.registry[command].callback(state, args[0]);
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

        state.rl.prompt();
    })

}