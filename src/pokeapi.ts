import { Cache } from "./pokecache.js";
import type { CacheEntry } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    #cache: Cache
    // https://pokeapi.co/api/v2/location-area/{id or name}/

    constructor() {
        this.#cache = new Cache(600_000);
    }

    closeCache() {
        this.#cache.stopReapLoop()
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL || `${PokeAPI.baseURL}/location-area`

        const cached = this.#cache.get<ShallowLocations>(url);

        if (cached) {
            return cached;
        }

        try {
            // Fetch data
            const res = await fetch(url);

            if (!res.ok) {
                throw new Error(`${res.status} ${res.statusText}`);
            }
            const resObj = await res.json() as ShallowLocations;

            // Add to cache
            this.#cache.add(url, resObj);
            return resObj;

        } catch (e) {
            throw new Error(`Error fetching locations: ${(e as Error).message}`);
        }

    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`

        const cached = this.#cache.get<Location>(url);

        if (cached) {
            return cached;
        }

        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw new Error(`${res.status} ${res.statusText}`);
            }

            const resObj: Location = await res.json();
            return resObj;
        } catch (e) {
            throw new Error(`Error fetching location '${locationName}': ${(e as Error).message}`)
        }
    }
}

export type ShallowLocations = {
    count: number,
    next: string,
    previous: string,
    results: {
        name: string,
        url: string
    }[],
};

export interface Location {
    id: number
    name: string
    game_index: number
    encounter_method_rates: EncounterMethodRate[]
    location: ShallowLocations
    names: Name[]
    pokemon_encounters: PokemonEncounter[]
}

export interface EncounterMethodRate {
    encounter_method: EncounterMethod
    version_details: VersionDetail[]
}

export interface EncounterMethod {
    name: string
    url: string
}

export interface VersionDetail {
    rate: number
    version: Version
}

export interface Version {
    name: string
    url: string
}

export interface Name {
    name: string
    language: Language
}

export interface Language {
    name: string
    url: string
}

export interface PokemonEncounter {
    pokemon: Pokemon
    version_details: VersionDetail2[]
}

export interface Pokemon {
    name: string
    url: string
}

export interface VersionDetail2 {
    version: Version2
    max_chance: number
    encounter_details: EncounterDetail[]
}

export interface Version2 {
    name: string
    url: string
}

export interface EncounterDetail {
    min_level: number
    max_level: number
    condition_values: any[]
    chance: number
    method: Method
}

export interface Method {
    name: string
    url: string
}
