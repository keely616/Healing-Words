// A spoken word as it is looked up: lowercase, letters and apostrophes only.
export const clean = (text) => text.toLowerCase().replace(/’/g, "'").replace(/[^a-z']/g, "");
