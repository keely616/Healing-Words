// // Our own words. These win over the downloaded list.
// export const KIND_WORDS = ["supple", "gorgeous", "special", "grow", "blooming"];
// export const HARSH_WORDS = ["wilt", "wither"];
// // The downloaded list scores these, but in speech they are usually filler.
// export const NEUTRAL_WORDS = ["like", "no"];

export const KIND_WORDS = [
    "good",
    "great",
    "supple",
    "gorgeous",
    "special",
    "grow",
    "blooming",
];

export const HARSH_WORDS = [
    "bad",
    "awful",
    "wilt",
    "wither",
];

export const NEUTRAL_WORDS = [
    "like",
    "no",
];

// Words a negator reaches past, as in "not very good".
export const FILLER_WORDS = ["a", "an", "very", "so", "really", "that", "too"];

// Words that turn around the word after them. Speech recognition may drop the
// apostrophe, so both spellings are listed.
export const NEGATORS = [
    "not",
    "never",
    "don't",
    "dont",
    "isn't",
    "isnt",
    "aren't",
    "arent",
    "wasn't",
    "wasnt",
];
