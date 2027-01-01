import { it, expect, describe } from 'vitest';
import { formatMoney } from './money';


describe('formatMoney', () => {
    it('formats money correctly', () => {
        expect(formatMoney(1999)).toBe('$19.99');
    });

    it('displays 2 decimals', () => {
        expect(formatMoney(1090)).toBe('$10.90');

        expect(formatMoney(1000)).toBe('$10.00');
    });
})
