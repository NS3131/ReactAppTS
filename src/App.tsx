import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';

// STEP 1: Define the App component as a functional component
// This demonstrates how to use the converted TypeScript components
const App: React.FC = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>React to TypeScript Conversion Demo</h1>
      
      {/* STEP 2: Using the Greeting component with proper typing */}
      <section style={{ marginBottom: '20px' }}>
        <h2>Greeting Component (Functional)</h2>
        <Greeting name="TypeScript Developer" />
        <Greeting name="React Enthusiast" />
        {/* TypeScript will catch errors like: <Greeting name={123} /> */}
      </section>

      {/* STEP 3: Using the Counter component with proper typing */}
      <section>
        <h2>Counter Component (Class-based)</h2>
        <Counter />
      </section>
    </div>
  );
};

export default App;

/*
USAGE DEMONSTRATION:

1. **Import Components**: Both converted components are imported normally
2. **Type Safety**: TypeScript ensures we pass the correct prop types
3. **IntelliSense**: IDE provides autocomplete for component props
4. **Error Prevention**: TypeScript catches type mismatches at compile time

BENEFITS OF THE CONVERSION:

1. **Type Safety**: 
   - Props are validated at compile time
   - State is typed and validated
   - Method signatures are explicit

2. **Better Developer Experience**:
   - Autocomplete for props and state
   - Clear error messages
   - Refactoring support

3. **Maintainability**:
   - Self-documenting interfaces
   - Easier to understand component contracts
   - Safer refactoring

4. **Team Collaboration**:
   - Clear interfaces show what data is expected
   - Reduces bugs from incorrect prop usage
   - Easier code reviews
*/
