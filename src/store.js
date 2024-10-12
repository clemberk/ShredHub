import { writable } from "svelte/store";

export const searchTerm = writable('');
export const markersHaveToBeUpdated = writable(false);
export const openCarousel = writable(false);
export const carouselImageString = writable("");

export const spotList = writable([]);

export const filters = writable({
    isRainproof: false,
    isPark: false,
    obstacles: {
        bank: false,
        bowl: false,
        curb: false,
        flatrail: false,
        gap: false,
        halfpipe: false,
        handrail: false,
        kicker: false,
        manualpad: false,
        miniramp: false,
        pole: false,
        funbox: false,
        quarterpipe: false,
        stairs: false,
    }
});