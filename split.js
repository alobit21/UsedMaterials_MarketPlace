const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf8');

const blocks = {};
const sections = content.split('\n// ── ');

// The first part before any // ── is imports
let importsBlock = sections[0];

for (let i = 1; i < sections.length; i++) {
  const newlineIdx = sections[i].indexOf('\n');
  const header = sections[i].substring(0, newlineIdx).replace(/─/g, '').trim();
  const body = sections[i].substring(newlineIdx + 1);
  blocks[header] = body;
}

// 1. constants.ts
fs.mkdirSync('src/constants', { recursive: true });
fs.writeFileSync('src/constants/colors.ts', `import type { CSSProperties } from "react";
${blocks['Design tokens (from design.md)']}
${blocks['Shared style helpers'].replace(/React\.CSSProperties/g, 'CSSProperties')}
export { tokens, fadeBase, fontDisplay, fontText };
`);

// Add exports to tokens
let colorsSrc = fs.readFileSync('src/constants/colors.ts', 'utf8');
colorsSrc = colorsSrc.replace('const tokens =', 'const tokens =');
colorsSrc = colorsSrc.replace('const fadeBase', 'const fadeBase');
fs.writeFileSync('src/constants/colors.ts', colorsSrc.replace(/const /g, 'export const '));

// 2. types.ts
fs.mkdirSync('src/types', { recursive: true });
fs.writeFileSync('src/types/index.ts', `import type { ReactNode } from "react";
${blocks['Types'].replace(/interface /g, 'export interface ')}
`);

// 3. hooks.ts
fs.mkdirSync('src/hooks', { recursive: true });
fs.writeFileSync('src/hooks/useFadeUp.ts', `import { useEffect, useRef } from "react";
${blocks['Fade-up hook'].replace('function useFadeUp', 'export function useFadeUp')}
`);

// 4. components/Icons.tsx
fs.mkdirSync('src/components', { recursive: true });
let iconsSrc = `import { tokens } from "../constants/colors";\n` + blocks['SVG Icons'].replace(/const Icon/g, 'export const Icon');
fs.writeFileSync('src/components/Icons.tsx', iconsSrc);

// 5. data.tsx
fs.writeFileSync('src/data/mockData.tsx', `import * as Icons from "../components/Icons";
import type { ListingCard, Category, Step, TrustItem } from "../types";

` + blocks['Data'].replace(/<Icon([A-Za-z]+) \/>/g, '<Icons.Icon$1 />').replace(/const /g, 'export const '));

// 6. components/UI.tsx
fs.writeFileSync('src/components/UI.tsx', `import { tokens, fadeBase, fontDisplay, fontText } from "../constants/colors";
import type { ReactNode } from "react";
import type { ListingCard } from "../types";
import { useFadeUp } from "../hooks/useFadeUp";

${blocks['Condition badge'].replace(/function /g, 'export function ')}
${blocks['Listing Card component'].replace(/function /g, 'export function ')}
${blocks['Listing grid'].replace(/function /g, 'export function ')}
${blocks['Button components'].replace(/function /g, 'export function ')}
${blocks['Section wrapper'].replace(/function /g, 'export function ')}
`);

// 7. App.tsx (Main component)
fs.writeFileSync('src/App.tsx', `import { tokens, fontDisplay, fontText, fadeBase } from "./constants/colors";
import { useFadeUp } from "./hooks/useFadeUp";
import { Section, BtnPrimary, BtnSecondary, ListingGrid } from "./components/UI";
import { heroListings, categories, steps, recentListings, trustItems } from "./data/mockData";

${blocks['Main component']}
`);

console.log("Splitting done");
