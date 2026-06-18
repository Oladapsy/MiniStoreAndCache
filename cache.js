// tanstack query like
// At its core, it is an aggressive, memoized state cache that treats UI components
//  as "subscribers."

// create a class:
// revisit class in js
// class User {
//   // The constructor initializes new objects
//   constructor(username, email) {
//     this.username = username; // Instance property
//     this.email = email;       // Instance property
//   }

//   // Instance method available to all objects created from this class
//   displayProfile() {
//     return `${this.username} can be reached at ${this.email}.`;
//   }
// }

// // Creating an object (instance) using the 'new' keyword
// const userOne = new User("Alice", "alice@example.com");
// console.log(userOne.displayProfile());
// // Output: Alice can be reached at alice@example.com.

// Tanstack:
export class MiniQueryCache {
  // the constructor initializes new object
  constructor() {
    this.cache = new Map(); // Holds query states keyed by a string
    this.listeners = new Set(); // Globally tracks changes across all cache items
  }

  // Get a cache entry. If it doesn't exist, initialize a default 'idle' entry.
  get(key) {
    if (!this.cache.has(key)) {
      this.cache.set(key, { data: null, error: null, status: "idle" });
    }
    return this.cache.get(key);
  }

  // Update a cache entry and notify global listeners
  set(key, nextState) {
    const currentState = this.get(key);
    const updatedState = { ...currentState, ...nextState };
    this.cache.set(key, updatedState);

    this.listeners.forEach((listener) => listener(key, updatedState));
  }

  subscribe(listener) {
    this.listeners.add(listener);
    // unsubscribe
    return () => this.listeners.delete(listener);
  }

  // the async fetch
  async fetch(key, function2fetch) {
    // get the current state
    const current = this.get(key);
    if (current.status === "loading") return; // Prevent duplicate parallel requests

    // Step a: Flip status to loading
    this.set(key, { status: "loading", error: null });

    try {
      // Step b: Execute the async operation (like a fetch request)
      const data = await function2fetch();
      // Step c: Success! Save data
      this.set(key, { data, status: "success" });
    } catch (error) {
      // Step d: Something broke. Save error
      this.set(key, { error: error.message || error, status: "error" });
    }
  }
}
