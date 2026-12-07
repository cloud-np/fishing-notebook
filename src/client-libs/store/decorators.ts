// Method wrappers for the stores. These are plain functions instead of `@decorators`
// because Vite 8 does not transpile decorator syntax in `.svelte.ts` files.

// Share the pending promise between concurrent calls that have the same arguments
export function isBusy<TArgs extends any[], TReturn>(method: (...args: TArgs) => Promise<TReturn>) {
	// Map to store pending promises by cache key
	const pendingPromises = new Map<string, Promise<TReturn>>();

	return (...args: TArgs): Promise<TReturn> => {
		const cacheKey = args.join("-");

		const existingPromise = pendingPromises.get(cacheKey);
		if (existingPromise) {
			return existingPromise;
		}

		const promise = method(...args).finally(() => {
			pendingPromises.delete(cacheKey);
		});

		pendingPromises.set(cacheKey, promise);
		return promise;
	};
}
