// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { initState } from "./state.js";

async function getData(): Promise<void> {
    const res = await fetch('https://pokeapi.co/api/v2/location-area/1');
    const resObj = await res.json();
    console.log(resObj);
    return;
}

async function main() {
    try {
        const state = initState();
        await startREPL(state);
    } catch (err) {
        if (err instanceof Error) {
            console.log(err.message)
        }
        else {
            console.log("Something went wrong");
        }
    }
}

main();
// getData();