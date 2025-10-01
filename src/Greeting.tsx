import React from 'react';

// STEP 1: Define the Props interface for type safety
// This replaces the implicit props object with a typed interface
interface GreetingProps {
  name: string; // The name prop must be a string
}

// STEP 2: Convert the functional component to TypeScript
// We explicitly type the props parameter using the interface we defined
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// STEP 3: Export the component (same as before)
export default Greeting;

/*
CONVERSION STEPS EXPLAINED:

1. **Added Props Interface**: 
   - Created `GreetingProps` interface to define the shape of props
   - Specified that `name` must be a string type
   - This provides compile-time type checking

2. **Typed the Component**:
   - Used `React.FC<GreetingProps>` to type the functional component
   - This tells TypeScript that this component accepts props of type GreetingProps
   - Provides better IntelliSense and error checking

3. **Benefits of TypeScript Conversion**:
   - Type safety: Prevents passing wrong prop types
   - Better IDE support: Autocomplete and error detection
   - Self-documenting code: Clear interface shows what props are expected
   - Compile-time error checking: Catches errors before runtime

ORIGINAL JAVASCRIPT:
const Greeting = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

CONVERTED TYPESCRIPT:
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};
*/
