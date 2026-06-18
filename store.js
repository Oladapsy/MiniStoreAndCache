// --- ZUSTAND CLONE (Synchronous State) ---
// a closure function that has an initial state as props
// create a variable for the state 
// i will need three functions: getState, setState, subscribe.

// the library initializes a plain JavaScript closure.
//  The entire infrastructure relies on a minimal "vanilla store" object 
// managing four properties

// state: A mutable JavaScript object serving as the single source of truth.
// listeners: A JavaScript Set containing active subscriber callback functions.
// getState: A simple function returning the current state object reference.
// setState: A function that non-destructively updates the state and forces subscriber execution.

export function createStore(initialState) {
  // 1. Private variables hidden inside this closure
  let state = initialState;
  const listeners = new Set(); // A Set holds unique listener functions

  // 2. Read state
  const getState = () => state;

  // 3. Update state and notify subscribers
  const setState = (updater) => {
    // If the updater is a function (e.g., state => state.count + 1), call it. 
    // Otherwise, treat it as a direct value.
    const nextState = typeof updater === 'function' ? updater(state) : updater;

    // Check if the state actually changed (avoids useless updates)
    if (!Object.is(state, nextState)) {
      const prevState = state;
      
      // Merge the old state with the new state (style shallow merge)
      state = typeof nextState === 'object' && nextState !== null
        ? { ...state, ...nextState }
        : nextState; // using a spread operator:

      // Notify everyone! Loop through all registered listener functions
      listeners.forEach((listener) => listener(state, prevState));
    }
  };

  // 4. Let components register a callback function to run when state changes
  const subscribe = (listener) => {
    listeners.add(listener);
    
    // unsubscribe
    // from the zud doc.
    // i heard its neccessary for clean up!
    // Return a cleanup function to remove this listener later
    return () => {
      listeners.delete(listener);
    };
  };

  // here will be the closure:
  // since it returns a function.
  // Return the API to the outside world
  return { getState, setState, subscribe };
}
