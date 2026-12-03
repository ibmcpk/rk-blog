// The site's mark, as an image satori can draw.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#2f6f66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 20.66 7v10L12 22 3.34 17V7Z"/><path d="M12.77 5.68l4.33 2.5M17.1 15.83l-4.33 2.5M6.14 14.5V9.5"/></svg>`;

export const ringDataUri = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
