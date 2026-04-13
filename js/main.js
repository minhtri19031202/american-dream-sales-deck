import { initNavigation } from './core/Router.js';
import { initScrollAnimations } from './core/Observer.js';
import { initVideoControl } from './core/VideoManager.js';
import { initHero } from './modules/Hero.js';
import { initContactForm } from './modules/Contact.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Remove Loader
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if(loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 800);
        }
        
        // 2. Initialize Modules after load
        initNavigation();
        initScrollAnimations();
        initVideoControl();
        initHero();
        initContactForm();
    }, 2200);
});