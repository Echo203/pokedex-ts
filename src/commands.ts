import { commandCatch } from "./commands/command_catch.js";
import { commandExit } from "./commands/command_exit.js";
import { commandExplore } from "./commands/command_explore.js";
import { commandHelp } from "./commands/command_help.js";
import { commandInspect } from "./commands/command_inspect.js";
import { commandMap } from "./commands/command_map.js";
import { commandMapB } from "./commands/command_mapb.js";
import { commandPokedex } from "./commands/command_pokedex.js";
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
        },
        map: {
            name: "map",
            description: "Dispaly first or next 20 locations",
            callback: commandMap
        },
        mapb: {
            name: "mapb",
            description: "Dispaly previous 20 locations",
            callback: commandMapB
        },
        explore: {
            name: "explore",
            description: "explore <location> <- to explore pokemons in given location",
            callback: commandExplore
        },
        catch: {
            name: "catch",
            description: "catch <pokemon's name> <- catch a pokemon",
            callback: commandCatch
        },
        inspect: {
            name: "inspect",
            description: "inspect <pokemon's name> <- to view catched pokemons details",
            callback: commandInspect
        },
        pokedex: {
            name: "pokedex",
            description: "display all caught pokemons",
            callback: commandPokedex
        }
    }
}
