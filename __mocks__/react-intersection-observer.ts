// Treat everything as in-view so Reveal-wrapped content renders during tests.
export const useInView = () => ({ ref: () => {}, inView: true });
