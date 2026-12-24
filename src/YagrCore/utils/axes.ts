import uPlot from 'uplot';
import type {Axis} from 'uplot';
import * as defaults from '../defaults';
import type Yagr from '../../';
import {YagrConfig, AxisOptions} from '../types';

import {asFn, getUnitSuffix, isNil, px, toFixed} from './common';
import {Axis as TypedAxis} from './types';

const YAGR_AXIS_TO_UPLOT_AXIS = {
    right: TypedAxis.Side.Right,
    top: TypedAxis.Side.Top,
    bottom: TypedAxis.Side.Bottom,
    left: TypedAxis.Side.Left,
};

const AXIS_SIDE_TO_ALIGN = {
    left: TypedAxis.Align.Right,
    right: TypedAxis.Align.Left,
    top: undefined,
    bottom: undefined,
};

export const getAxisPositioning = (side: AxisOptions['side'], align: Axis['align']) => {
    return {
        side: side ? YAGR_AXIS_TO_UPLOT_AXIS[side] : TypedAxis.Side.Left,
        align: align || (side ? AXIS_SIDE_TO_ALIGN[side] : undefined),
    };
};

export const getDefaultNumberFormatter = (precision: 'auto' | number, nullValue = '') => {
    return (n: number | null) => {
        if (isNil(n)) {
            return nullValue;
        }

        if (n === 0) {
            return '0';
        }

        const abs = Math.abs(n);
        const precisionNum = precision === 'auto' ? 2 : precision;

        const [pow, suffix] = getUnitSuffix(abs);
        const transformedValue = n / pow;

        return (
            (precision === 'auto'
                ? String(transformedValue).replace(/\.(\d{5,})/, (match) => {
                      return match.slice(0, 6);
                  })
                : toFixed(transformedValue, precisionNum)) + suffix
        );
    };
};

/*
 * Generates ticks labels values
 */
const getNumericValueFormatter = (axisConfig: AxisOptions) => {
    const p = axisConfig.precision;
    const numFormatter = getDefaultNumberFormatter(typeof p === 'number' ? p : p || 'auto', '');
    return function defaultNumericValueFormatter(_: unknown, ticks: number[]) {
        return ticks.map(numFormatter);
    };
};

const dayTimeFormatter = uPlot.fmtDate('{DD}.{MM}.{YYYY}');
const dateTimeFormatter = uPlot.fmtDate('{HH}:{mm}:{ss}');
const minuteFormatter = uPlot.fmtDate('{mm}:{ss}');
const secondFormatter = uPlot.fmtDate('{mm}:{ss}.{fff}');
const yearFormatter = uPlot.fmtDate('{YYYY}');

function getTimeFormatterByRange(range: number, ticksCount: number) {
    let formatter = dayTimeFormatter;
    const minRange = Math.ceil(range / ticksCount);

    if (minRange <= defaults.SECOND) {
        formatter = secondFormatter;
    } else if (minRange <= defaults.MINUTE) {
        formatter = minuteFormatter;
    } else if (minRange <= defaults.DAY) {
        formatter = dateTimeFormatter;
    } else if (minRange >= defaults.YEAR) {
        formatter = yearFormatter;
    }

    return (x: number) => formatter(new Date(x));
}

export const getTimeFormatter = (config: YagrConfig) => {
    const msm = config.chart.timeMultiplier || defaults.TIME_MULTIPLIER;
    return (_: unknown, ticks: number[]) => {
        const range = ticks[ticks.length - 1] - ticks[0];
        const rangeMs = range / msm;
        const formatter = getTimeFormatterByRange(rangeMs, ticks.length);

        return ticks.map((rawValue) => {
            return formatter(rawValue / msm);
        });
    };
};

function getSplits(splitsCount: number) {
    return (_: uPlot, __: number, scaleMin: number, scaleMax: number) => {
        if (splitsCount <= 2) {
            return [scaleMin, scaleMax];
        }

        const dist = Math.abs(scaleMax - scaleMin);
        const step = dist / (splitsCount - 1);
        let i = step;
        const splits = [];
        while (scaleMin + i < scaleMax) {
            splits.push(scaleMin + i);
            i += step;
        }
        return [scaleMin, ...splits, scaleMax];
    };
}

// eslint-disable-next-line complexity
function getAxis(axisConfig: AxisOptions, yagr: Yagr, defaultFont: string): Axis {
    const theme = yagr.utils.theme;
    const config = yagr.config;

    const axis: Axis = {
        splits: axisConfig.splitsCount ? getSplits(axisConfig.splitsCount) : axisConfig.splits,
        show: typeof axisConfig.show === 'undefined' ? true : axisConfig.show,
        label: axisConfig.label || undefined,
        labelSize: axisConfig.labelSize || defaults.Y_AXIS_LABEL_SIZE,
        labelFont: axisConfig.labelFont || defaultFont,
        font: axisConfig.font || defaultFont,
        stroke: axisConfig.stroke || (() => theme.AXIS_STROKE),
        ticks: axisConfig.ticks ? {...theme.Y_AXIS_TICKS, ...axisConfig.ticks} : theme.Y_AXIS_TICKS,
        grid: config.grid || axisConfig.grid || theme.GRID,
    };

    if (axisConfig.scale === defaults.DEFAULT_X_SCALE) {
        return Object.assign(axis, {
            getFormatter: getTimeFormatterByRange,
            gap: axisConfig.gap ?? defaults.X_AXIS_TICK_GAP,
            size: asFn(axisConfig.size) || (() => defaults.X_AXIS_SIZE),
            values: axisConfig.values || getTimeFormatter(config),
            ticks: axisConfig.ticks ? {...theme.X_AXIS_TICKS, ...axisConfig.ticks} : theme.X_AXIS_TICKS,
            scale: defaults.DEFAULT_X_SCALE,
            space: axisConfig.space || (() => defaults.X_AXIS_SPACE),
            incrs: axisConfig.incrs || (() => defaults.X_AXIS_INCRS.map((i) => i * (config.chart.timeMultiplier || defaults.TIME_MULTIPLIER))),
            ...(axisConfig.side
                ? getAxisPositioning(axisConfig.side, axisConfig.align)
                : {side: TypedAxis.Side.Bottom}),
            stroke: axisConfig.stroke || (() => theme.AXIS_STROKE),
        });
    }

    Object.assign(axis, {
        gap: axisConfig.gap ?? defaults.Y_AXIS_TICK_GAP,
        size: asFn(axisConfig.size) || defaults.Y_AXIS_SIZE,
        values: axisConfig.values || getNumericValueFormatter(axisConfig),
        scale: axisConfig.scale || defaults.DEFAULT_Y_SCALE,
        getFormatter: () =>
            getDefaultNumberFormatter(
                typeof axisConfig.precision === 'number' ? axisConfig.precision : axisConfig.precision || 'auto',
                '',
            ),
        ...getAxisPositioning(axisConfig.side || 'left', axisConfig.align),
    });

    if (axisConfig.space) {
        axis.space = axisConfig.space;
    }

    return axis;
}

export function getRedrawOptionsForAxesUpdate(axes: YagrConfig['axes']) {
    const options: [series: boolean, axes: boolean] = [false, true];

    Object.values(axes).forEach((s) => {
        const uOpts: (keyof AxisOptions)[] = ['align', 'side', 'size', 'label', 'labelFont', 'labelGap', 'labelSize'];
        if (uOpts.some((t) => s[t] !== undefined)) {
            options[1] = true;
        }
    });

    return options;
}


function pxRatioFont(font: string) {
	let fontSize, fontSizeCss;
    // eslint-disable-next-line no-return-assign
	font = font.replace(/(\d+)px/, (_, p1) => px((fontSize = Math.round((fontSizeCss = Number(p1)) * window.devicePixelRatio))));
	return [font, fontSize, fontSizeCss];
}

export function updateAxis(yagr: Yagr, uAxis: Axis, axisConfig: AxisOptions) {
    const upd = getAxis(
        {
            ...axisConfig,
            font: uAxis.font,
            labelFont: uAxis.labelFont,
        },
        yagr,
        defaults.AXIS_LABEL_FONT,
    );

    upd.ticks = {...uAxis.ticks, ...upd.ticks};
    upd.grid = {...uAxis.grid, ...upd.grid};
    upd.border = {...uAxis.border, ...upd.border};
    upd.splits = upd.splits || uAxis.splits;

    /**
     * uPlot implicitly converts theese properties and mutate axis.font and axis.labelFont
     * but doesn't cover it with typings.
     * @see https://github.com/leeoniya/uPlot/blob/378faf6fab9b84d86fd25a5b4425dc44d486b64d/src/uPlot.js#L275
     */
    if (axisConfig.font && axisConfig.font !== uAxis.font?.[0]) {
        //@ts-ignore 
        upd.font = pxRatioFont(axisConfig.font);
    }
    if (axisConfig.labelFont && axisConfig.labelFont !== uAxis.labelFont?.[0]) {
        //@ts-ignore
        upd.labelFont = pxRatioFont(axisConfig.labelFont);
    }

    Object.assign(uAxis, upd);

    yagr.plugins.plotLines?.update(axisConfig.plotLines, axisConfig.scale);
}

export function configureAxes(yagr: Yagr, config: YagrConfig) {
    const axes: Axis[] = [];
    const fontFamily =
        getComputedStyle(yagr.root).getPropertyValue('--yagr-font-family').trim() ||
        defaults.DEFAULT_AXIS_FONT_FAMILY;
    const defaultFont = `${defaults.DEFAULT_AXIS_FONT} ${fontFamily}`;

    Object.entries(config.axes).forEach(([scale, axisConfig]) => {
        axes.push(getAxis({...axisConfig, scale}, yagr, defaultFont));
    });

    const x = defaults.DEFAULT_X_SCALE;
    const y = defaults.DEFAULT_Y_SCALE;

    if (!config.axes[x]) {
        axes.push(getAxis({scale: x}, yagr, defaultFont));
    }

    if (!axes.find(({scale}) => scale !== x)) {
        axes.push(getAxis({scale: y}, yagr, defaultFont));
    }

    return axes;
}
