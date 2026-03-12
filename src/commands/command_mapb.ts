import type { State } from "src/state.js";
import type { ShallowLocations } from "src/pokeapi.js";

export async function commandMapB(state: State): Promise<void> {
    const fetchedData = await state.PokeAPI.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = fetchedData.next;
    updateStateURLs(state, fetchedData);
    printLocations(fetchedData);
    return;
};

function updateStateURLs(state: State, data: ShallowLocations): void {
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
}

function printLocations(locations: ShallowLocations) {
    locations.results.forEach(location => console.log(`${location.name}`))
}