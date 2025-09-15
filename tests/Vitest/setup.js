import { config } from '@vue/test-utils';
import { vi } from 'vitest';
import '@testing-library/jest-dom';

// Globally stub router components to avoid installing the real router plugin in tests
config.global.stubs = {
    RouterLink: {
        props: ['to'],
        template: `<a :href="typeof to === 'string' ? to : (to && to.path) || '#'"><slot /></a>`,
    },
    RouterView: true,
};

// Provide a minimal mock $router available to all components
config.global.mocks = {
    $router: {
        push: vi.fn(),
        replace: vi.fn(),
        go: vi.fn(),
        back: vi.fn(),
        forward: vi.fn(),
    },
};