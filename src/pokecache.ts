import { clearInterval, setInterval } from "node:timers";

export type CacheEntry<T> = {
    createdAt: number,
    val: T
}

export class Cache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: ReturnType<typeof setInterval> | undefined = undefined;
    #interval: number;

    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    add<T>(key: string, val: CacheEntry<T>): void {
        this.#cache.set(key, val);
    }

    get<T>(key: string): CacheEntry<T> | undefined {
        if (this.#cache.has(key)) {
            return this.#cache.get(key);
        }
        return undefined;
    }

    // Check cache entries and their age
    // Clear aged ones
    #reap() {
        for (const [key, val] of this.#cache) {
            if (val.createdAt < Date.now() - this.#interval) {
                this.#cache.delete(key);
            }
        }
    }

    #startReapLoop() {
        const intervalId = setInterval(this.#reap, this.#interval);
        this.#reapIntervalId = intervalId;
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}