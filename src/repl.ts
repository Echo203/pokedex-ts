import { createInterface } from "node:readline";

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
        console.log(`Your command was: ${input[0]}`);
        rl.prompt();
    })
}