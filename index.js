import { createStore } from './store.js';
// import { MiniQueryCache } from './cache.js';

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

