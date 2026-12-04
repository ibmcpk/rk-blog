// A single point: the site's nuqta mark.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5.5" fill="#d8c998"/></svg>`;

export const nuqtaDataUri = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
