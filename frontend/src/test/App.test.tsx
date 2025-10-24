import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { App } from '../App';

describe('App', () => {
    it('should render without crashing', async () => {
        render(<App />);
        const element = await screen.findByText(/Start writing your app here!/i);
        expect(element).toBeInTheDocument();
    });
});
