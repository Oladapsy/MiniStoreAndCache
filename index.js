import { createStore } from './store.js';
import { MiniQueryCache } from './cache.js';

console.log("=== TESTING ZUSTAND STORE ===");
const counterStore = createStore({ count: 0 });

// Subscribe to store updates
const unsubscribeStore = counterStore.subscribe((state, prev) => {
  console.log(`Store: Count went from ${prev.count} to ${state.count}`);
});

counterStore.setState({ count: 5 }); // Triggers listener
counterStore.setState((state) => ({ count: state.count + 1 })); // Triggers listener with function
unsubscribeStore(); // Turn it off

// test for the cache 
console.log("==== TESTING THE TANSTACK QUERY ====")

const apiCache = new MiniQueryCache();

// Subscribe to cache updates
apiCache.subscribe((key, state) => {
  console.log(`Cache [${key}]: Status is now -> ${state.status} | Data:`, state.data);
});

// A dummy network request that takes 1 second to complete
const mockApiCall = () => new Promise((resolve) => setTimeout(() => resolve({ id: 101, user: "Rise" }), 1000));

apiCache.fetch('user_data', mockApiCall);