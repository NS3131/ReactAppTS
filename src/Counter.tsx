import React, { Component } from 'react';

// STEP 1: Define the State interface for type safety
// This replaces the implicit state object with a typed interface
interface CounterState {
  count: number; // The count property must be a number
}

// STEP 2: Convert the class component to TypeScript
// We specify the props type (empty object) and state type (CounterState)
class Counter extends Component<{}, CounterState> {
  // STEP 3: Initialize state with proper typing
  // TypeScript now knows the shape of our state object
  state: CounterState = {
    count: 0
  };

  // STEP 4: Type the event handler method
  // We specify that this method returns void and takes no parameters
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // STEP 5: Type the render method (implicitly typed by extending Component)
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// STEP 6: Export the component (same as before)
export default Counter;

/*
CONVERSION STEPS EXPLAINED:

1. **Added State Interface**:
   - Created `CounterState` interface to define the shape of state
   - Specified that `count` must be a number type
   - This provides compile-time type checking for state

2. **Typed the Class Component**:
   - Used `Component<{}, CounterState>` to type the class component
   - First generic parameter `{}` is for props (empty in this case)
   - Second generic parameter `CounterState` is for state type
   - This tells TypeScript the expected shape of props and state

3. **Typed State Property**:
   - Explicitly typed `state: CounterState`
   - This ensures state always matches our interface
   - Provides better IntelliSense and error checking

4. **Typed Methods**:
   - Added return type `: void` to the `increment` method
   - This makes the method signature explicit and type-safe

5. **Benefits of TypeScript Conversion**:
   - Type safety: Prevents state/props type mismatches
   - Better IDE support: Autocomplete for state and props
   - Self-documenting code: Clear interfaces show expected data shapes
   - Compile-time error checking: Catches errors before runtime
   - Refactoring safety: Changes to interfaces update all usages

ORIGINAL JAVASCRIPT:
class Counter extends Component {
  state = {
    count: 0
  };
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  // ... rest of component
}

CONVERTED TYPESCRIPT:
class Counter extends Component<{}, CounterState> {
  state: CounterState = {
    count: 0
  };
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };
  // ... rest of component
}
*/
