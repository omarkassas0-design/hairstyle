import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ivory: '#F7F3ED', champagne: '#E7D8C9', taupe: '#B69B82', mocha: '#665044', espresso: '#29231F' }, fontFamily: { display: ['Georgia', 'serif'], sans: ['Arial', 'sans-serif'] } } }, plugins: [] };
export default config;
