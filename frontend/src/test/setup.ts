import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Cleanup after each test case
afterEach(() => {
    cleanup();
});

// Mock React.act for React 19 compatibility
import { vi } from 'vitest';
import React from 'react';

if (!React.act) {
    // @ts-expect-error - React 19 compatibility fix
    React.act = vi.fn(callback => {
        const result = callback();
        if (result && typeof result.then === 'function') {
            return result;
        }
        return Promise.resolve();
    });
}
