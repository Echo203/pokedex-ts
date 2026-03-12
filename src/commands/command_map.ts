import type { State } from "src/state.js";
import type { ShallowLocations } from "src/pokeapi.js";

export async function commandMap(state: State): Promise<void> {
    const fetchedData = await state.PokeAPI.fetchLocations(state.nextLocationsURL);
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