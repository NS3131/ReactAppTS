"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const Greeting_1 = __importDefault(require("./Greeting"));
const Counter_1 = __importDefault(require("./Counter"));
// STEP 1: Define the App component as a functional component
// This demonstrates how to use the converted TypeScript components
const App = () => {
    return ((0, jsx_runtime_1.jsxs)("div", { style: { padding: '20px', fontFamily: 'Arial, sans-serif' }, children: [(0, jsx_runtime_1.jsx)("h1", { children: "React to TypeScript Conversion Demo" }), (0, jsx_runtime_1.jsxs)("section", { style: { marginBottom: '20px' }, children: [(0, jsx_runtime_1.jsx)("h2", { children: "Greeting Component (Functional)" }), (0, jsx_runtime_1.jsx)(Greeting_1.default, { name: "TypeScript Developer" }), (0, jsx_runtime_1.jsx)(Greeting_1.default, { name: "React Enthusiast" })] }), (0, jsx_runtime_1.jsxs)("section", { children: [(0, jsx_runtime_1.jsx)("h2", { children: "Counter Component (Class-based)" }), (0, jsx_runtime_1.jsx)(Counter_1.default, {})] })] }));
};
exports.default = App;
