"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
// STEP 2: Convert the class component to TypeScript
// We specify the props type (empty object) and state type (CounterState)
class Counter extends react_1.Component {
    constructor() {
        super(...arguments);
        // STEP 3: Initialize state with proper typing
        // TypeScript now knows the shape of our state object
        this.state = {
            count: 0
        };
        // STEP 4: Type the event handler method
        // We specify that this method returns void and takes no parameters
        this.increment = () => {
            this.setState({ count: this.state.count + 1 });
        };
    }
    // STEP 5: Type the render method (implicitly typed by extending Component)
    render() {
        return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsxs)("p", { children: ["Count: ", this.state.count] }), (0, jsx_runtime_1.jsx)("button", { onClick: this.increment, children: "Increment" })] }));
    }
}
// STEP 6: Export the component (same as before)
exports.default = Counter;
