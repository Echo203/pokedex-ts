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
            this.#cache.add(url, resObj);
            return resObj;
        } catch (e) {
            throw new Error(`Error fetching location '${locationName}': ${(e as Error).message}`)
        }
    }

    async fetchPokemon(pokemonName: string): Promise<PokemonDetails> {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

        const cached = this.#cache.get<PokemonDetails>(url);

        if (cached) {
            return cached;
        }

        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw new Error(`Failed to fetch ${pokemonName} data`);
            }

            const resObj: PokemonDetails = await res.json();
            this.#cache.add(url, resObj);
            return resObj;
        } catch (e) {
            throw new Error(`Error fetching: '${pokemonName}': ${(e as Error).message}`)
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

export type PokemonDetails = {
    id: number
    name: string
    base_experience: number
    height: number
    is_default: boolean
    order: number
    weight: number
    abilities: Array<{
        is_hidden: boolean
        slot: number
        ability: {
            name: string
            url: string
        }
    }>
    forms: Array<{
        name: string
        url: string
    }>
    game_indices: Array<{
        game_index: number
        version: {
            name: string
            url: string
        }
    }>
    held_items: Array<{
        item: {
            name: string
            url: string
        }
        version_details: Array<{
            rarity: number
            version: {
                name: string
                url: string
            }
        }>
    }>
    location_area_encounters: string
    moves: Array<{
        move: {
            name: string
            url: string
        }
        version_group_details: Array<{
            level_learned_at: number
            version_group: {
                name: string
                url: string
            }
            move_learn_method: {
                name: string
                url: string
            }
            order: number
        }>
    }>
    species: {
        name: string
        url: string
    }
    sprites: {
        back_default: string
        back_female: any
        back_shiny: string
        back_shiny_female: any
        front_default: string
        front_female: any
        front_shiny: string
        front_shiny_female: any
        other: {
            dream_world: {
                front_default: string
                front_female: any
            }
            home: {
                front_default: string
                front_female: any
                front_shiny: string
                front_shiny_female: any
            }
            "official-artwork": {
                front_default: string
                front_shiny: string
            }
            showdown: {
                back_default: string
                back_female: any
                back_shiny: string
                back_shiny_female: any
                front_default: string
                front_female: any
                front_shiny: string
                front_shiny_female: any
            }
        }
        versions: {
            "generation-i": {
                "red-blue": {
                    back_default: string
                    back_gray: string
                    front_default: string
                    front_gray: string
                }
                yellow: {
                    back_default: string
                    back_gray: string
                    front_default: string
                    front_gray: string
                }
            }
            "generation-ii": {
                crystal: {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
                gold: {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
                silver: {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
            }
            "generation-iii": {
                emerald: {
                    front_default: string
                    front_shiny: string
                }
                "firered-leafgreen": {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
                "ruby-sapphire": {
                    back_default: string
                    back_shiny: string
                    front_default: string
                    front_shiny: string
                }
            }
            "generation-iv": {
                "diamond-pearl": {
                    back_default: string
                    back_female: any
                    back_shiny: string
                    back_shiny_female: any
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
                "heartgold-soulsilver": {
                    back_default: string
                    back_female: any
                    back_shiny: string
                    back_shiny_female: any
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
                platinum: {
                    back_default: string
                    back_female: any
                    back_shiny: string
                    back_shiny_female: any
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
            }
            "generation-v": {
                "black-white": {
                    animated: {
                        back_default: string
                        back_female: any
                        back_shiny: string
                        back_shiny_female: any
                        front_default: string
                        front_female: any
                        front_shiny: string
                        front_shiny_female: any
                    }
                    back_default: string
                    back_female: any
                    back_shiny: string
                    back_shiny_female: any
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
            }
            "generation-vi": {
                "omegaruby-alphasapphire": {
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
                "x-y": {
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
            }
            "generation-vii": {
                icons: {
                    front_default: string
                    front_female: any
                }
                "ultra-sun-ultra-moon": {
                    front_default: string
                    front_female: any
                    front_shiny: string
                    front_shiny_female: any
                }
            }
            "generation-viii": {
                icons: {
                    front_default: string
                    front_female: any
                }
            }
        }
    }
    cries: {
        latest: string
        legacy: string
    }
    stats: Array<{
        base_stat: number
        effort: number
        stat: {
            name: string
            url: string
        }
    }>
    types: Array<{
        slot: number
        type: {
            name: string
            url: string
        }
    }>
    past_types: Array<{
        generation: {
            name: string
            url: string
        }
        types: Array<{
            slot: number
            type: {
                name: string
                url: string
            }
        }>
    }>
    past_abilities: Array<{
        generation: {
            name: string
            url: string
        }
        abilities: Array<{
            ability: any
            is_hidden: boolean
            slot: number
        }>
    }>
}
