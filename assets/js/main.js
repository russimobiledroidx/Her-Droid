
// Initialize all interactivity features
import { initMobileMenu, initStickyNav, initActiveNav, initHoverEffects, initBackToTop, initSmoothScrolling } from './components/navigation.js';
import { initStatsObserver } from './components/stats.js';
import { initAllAnimations } from './components/animations.js';

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScrolling();
    initMobileMenu();
    initStickyNav();
    initActiveNav();
    initHoverEffects();
    initBackToTop();
    initStatsObserver();
    initAllAnimations();
});