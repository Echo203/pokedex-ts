import { describe, expect, test } from "vitest";
import { getCommands } from "./commands.js";
import { commandExit } from "./commands/command_exit.js";


describe.each([
    {
        input: "exit",
        expected: {
            exit: {
                name: "exit",
                description: "Exits the pokedex",
                callback: commandExit
            }
        },
    },
    // TODO: more test cases here
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        const actual = getCommands();

        expect(actual).toHaveProperty(input)
        expect(actual[input]).toHaveProperty("name")
        expect(actual[input]["name"]).toBe(input)

        expect(actual[input]).toHaveProperty("description")
        expect(actual[input]).toHaveProperty("callback")


        // expect(actual).toHaveLength(expected.length);

        // expect(actual).toBe(expected);
    });
});