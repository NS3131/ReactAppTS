"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
// STEP 2: Convert the functional component to TypeScript
// We explicitly type the props parameter using the interface we defined
const Greeting = ({ name }) => {
    return (0, jsx_runtime_1.jsxs)("div", { children: ["Hello, ", name, "!"] });
};
// STEP 3: Export the component (same as before)
exports.default = Greeting;
