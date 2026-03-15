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

    add<T>(key: string, val: any): void {
        const data: CacheEntry<T> = {
            val: val,
            createdAt: Date.now()
        }
        this.#cache.set(key, data);
    }

    get<T>(key: string): T | undefined {
        const data = this.#cache.get(key);
        if (data !== undefined) {
            return data.val as T;
        }
        return undefined;
    }

    // Check cache entries and their age
    // Clear aged ones
    #reap() {
        const now = Date.now();
        for (const [key, val] of this.#cache) {
            if (val.createdAt < now - this.#interval) {
                this.#cache.delete(key);
            }
        }
    }

    #startReapLoop() {
        const intervalId = setInterval(() => this.#reap(), this.#interval);
        this.#reapIntervalId = intervalId;
    }

    stopReapLoop() {
        if (this.#reapIntervalId) {
            clearInterval(this.#reapIntervalId);
            this.#reapIntervalId = undefined;
        }
    }
}