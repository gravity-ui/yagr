import ColorParser from '../../src/YagrCore/utils/colors';

describe('ColorParser.parseRgba', () => {
    it.each([
        ['#aBc', [170, 187, 204, 1]],
        ['#abc8', [170, 187, 204, 136 / 255]],
        ['#00Ff80', [0, 255, 128, 1]],
        ['#12345600', [18, 52, 86, 0]],
        ['#12345680', [18, 52, 86, 128 / 255]],
    ])('should parse %s', (color, expected) => {
        expect(ColorParser.parseRgba(color)).toEqual(expected);
    });

    it.each(['#12', '#12345', '#1234567', '#12345g', '#123456789'])('should reject %s', (color) => {
        expect(ColorParser.parseRgba(color)).toBeNull();
    });
});
