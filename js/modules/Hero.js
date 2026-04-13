import { smoothScrollTo } from '../utils/helpers.js';

export const initHero = () => {
    const exploreBtn = document.getElementById('exploreBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => smoothScrollTo('retail'));
    }

    const watchBtn = document.getElementById('watchFilmBtn');
    if (watchBtn) {
        watchBtn.addEventListener('click', () => {
            alert("In production, this opens a cinematic lightbox.");
        });
    }
};