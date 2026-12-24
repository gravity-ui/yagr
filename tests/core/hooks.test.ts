import {MinimalValidConfig} from '../../src';
import Yagr from '../../src/YagrCore';

describe('yagr hooks', () => {
    it('redraws only mounted charts when fonts finish loading', async () => {
        const originalFonts = Object.getOwnPropertyDescriptor(document, 'fonts');
        let finishLoading!: () => void;
        const ready = new Promise<void>((resolve) => {
            finishLoading = resolve;
        });
        Object.defineProperty(document, 'fonts', {value: {status: 'loading', ready}, configurable: true});

        try {
            const config = {timeline: [1, 2], series: [{data: [1, 2]}]};
            const chart = new Yagr(document.createElement('div'), config);
            const removed = new Yagr(document.createElement('div'), config);
            await Promise.resolve();

            const redraw = jest.spyOn(chart.uplot, 'redraw');
            const removedRedraw = jest.spyOn(removed.uplot, 'redraw');
            removed.dispose();
            finishLoading();
            await ready;

            expect(redraw).toHaveBeenCalledWith(false, true);
            expect(removedRedraw).not.toHaveBeenCalled();
            chart.dispose();
        } finally {
            if (originalFonts) {
                Object.defineProperty(document, 'fonts', originalFonts);
            } else {
                Reflect.deleteProperty(document, 'fonts');
            }
        }
    });

    it('should call ready hook', async () => {
        await new Promise<void>((resolve) => {
            const cfg: MinimalValidConfig = {
                timeline: [1, 2, 3],
                series: [{data: [1, 2, 3]}],
                hooks: {
                    ready: [
                        () => {
                            expect(true).toBeTruthy();
                            resolve();
                        },
                    ],
                },
            };

            // eslint-disable-next-line no-new
            new Yagr(window.document.body, cfg);
        });
    });

    it('should call stage hooks', async () => {
        const processedStages: string[] = [];

        await new Promise<void>((resolve) => {
            const cfg: MinimalValidConfig = {
                timeline: [1, 2, 3],
                series: [{data: [1, 2, 3]}],
                hooks: {
                    stage: [({stage}) => processedStages.push(stage)],
                    ready: [
                        async () => {
                            await expect(processedStages).toEqual(['config', 'processing', 'uplot', 'render']);
                            resolve();
                        },
                    ],
                },
            };

            // eslint-disable-next-line no-new
            new Yagr(window.document.body, cfg);
        });
    });
});
