/*
*  Power BI Visual CLI
*
*  Copyright (c) Microsoft Corporation
*  All rights reserved.
*  MIT License
*
*  Permission is hereby granted, free of charge, to any person obtaining a copy
*  of this software and associated documentation files (the ""Software""), to deal
*  in the Software without restriction, including without limitation the rights
*  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
*  copies of the Software, and to permit persons to whom the Software is
*  furnished to do so, subject to the following conditions:
*
*  The above copyright notice and this permission notice shall be included in
*  all copies or substantial portions of the Software.
*
*  THE SOFTWARE IS PROVIDED *AS IS*, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
*  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
*  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
*  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
*  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
*  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
*  THE SOFTWARE.
*/

"use strict";

// Imports
import powerbi from "powerbi-visuals-api";
import { FormattingSettingsService } from "powerbi-visuals-utils-formattingmodel";
import Plotly, { Data, Layout } from 'plotly.js-basic-dist-min';
import { VisualFormattingSettingsModel } from "./settings";

import "./../style/visual.less";

import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisual = powerbi.extensibility.visual.IVisual;


// Interface and Types
interface CategoryValuePair {
    category: string;
    value: number;
}

/**
 * Main Visual Class for rendering Pareto Chart
 */
export class Visual implements IVisual {
    private target: HTMLElement;
    private chartContainer: HTMLElement
    private settings: VisualFormattingSettingsModel;
    private formattingSettingsService: FormattingSettingsService;

    /**
     * Constructor - initializes target element and chart container
     */
    constructor(options: VisualConstructorOptions) {
        this.target = options.element;
        this.chartContainer = document.createElement("div");
        this.target.appendChild(this.chartContainer);
        this.formattingSettingsService = new FormattingSettingsService();
    };

    /**
     * Called when visual updates (data refresh, resize, settings change, etc.)
     */
    public update(options: VisualUpdateOptions) {

        // Load formatting settings from Power BI property pane
        this.settings = this.formattingSettingsService.populateFormattingSettingsModel(
            VisualFormattingSettingsModel,
            options.dataViews[0]
        );

        const dataView: powerbi.DataView | undefined = options.dataViews && options.dataViews[0];

        // Return if no valid categorical data is available
        if (!dataView || !dataView.categorical || dataView.categorical.categories.length === 0 || dataView.categorical.values.length === 0) {
            return;
        };

        // Extract category and value columns
        const categoryColumn: powerbi.DataViewCategoryColumn = dataView.categorical.categories[0];
        const valueColumn: powerbi.DataViewValueColumn = dataView.categorical.values[0];

        // Building data array 
        const dataArray: CategoryValuePair[] = categoryColumn.values.map((category: powerbi.PrimitiveValue, index: number) => ({
            category: category != null ? String(category) : "N/A",
            value: valueColumn.values[index] != null ? Number(valueColumn.values[index]) : 0
        }));

        // Sort values in descending order
        dataArray.sort((firstItem, secondItem) => secondItem.value - firstItem.value);

        // Extract X and Y values
        const xCategories: string[] = dataArray.map((dataPoint: CategoryValuePair) => dataPoint.category);
        const yValues: number[] = dataArray.map((dataPoint: CategoryValuePair) => dataPoint.value);

        // Compute cumulative percentage for Pareto line
        const totalValue: number = yValues.reduce((accumulatedTotal: number, currentValue: number) => accumulatedTotal + currentValue, 0);

        let cumulativeSum: number = 0;

        const cumulativePercentage: number[] = yValues.map((currentValue: number) => {
            cumulativeSum += currentValue;
            return (cumulativeSum / totalValue) * 100;
        });

        /**
         * Bar Trace - Represents frequency/values
         */
        const barTrace: Data = {
            x: xCategories,
            y: yValues,
            type: "bar",
            name: "Bar",
            marker: {
                color: this.settings.barSettings.barColor.value.value,
                line: {
                    color: this.settings.barSettings.barBorderColor.value.value,
                    width: this.settings.barSettings.barBorderWidth.value
                },
            },
            text: yValues.map(value => value.toString()),
            textposition: "outside",
            textfont: {
                size: this.settings.barSettings.barTextFontSize.value,
                color: this.settings.barSettings.barTextColor.value.value
            },
            hoverinfo: this.settings.barSettings.showBarHover.value ? "text" : "none",
            hovertext: xCategories.map((category, index) => (
                `Category: ${category}<br>
                Value: ${yValues[index]}<br>
                Cumulative %: ${cumulativePercentage[index].toFixed(2)}%`
            )),
            hoverlabel: {
                bgcolor: this.settings.barSettings.barHoverBgColor.value.value,
                font: {
                    color: this.settings.barSettings.barHoverFontColor.value.value,
                    size: this.settings.barSettings.barHoverFontSize.value
                },
                bordercolor: this.settings.barSettings.barHoverBorderColor.value.value
            },
            cliponaxis: false
        };

        /**
         * Line Trace - Represents cumulative percentage (Pareto curve)
         */
        const cumulativeLineTrace: Data = {
            x: xCategories,
            y: cumulativePercentage,
            type: "scatter",
            name: "cumulative %",
            mode: "text+lines+markers",
            yaxis: "y2",
            line: {
                color: this.settings.lineSettings.lineColor.value.value,
                width: this.settings.lineSettings.lineWidth.value
            },
            marker: {
                size: this.settings.lineSettings.markerSize.value,
                color: this.settings.lineSettings.markerColor.value.value,
                line: {
                    color: this.settings.lineSettings.markerBorderColor.value.value,
                    width: this.settings.lineSettings.markerBorderWidth.value
                },
                symbol: "circle"
            },
            text: cumulativePercentage.map(percentage => percentage.toFixed(2) + "%"),
            textposition: "top center",
            textfont: {
                size: this.settings.lineSettings.lineTextFontSize.value,
                color: this.settings.lineSettings.lineTextColor.value.value
            },
            hoverinfo: this.settings.lineSettings.showLineHover.value ? "text" : "none",
            hovertext: xCategories.map((category, index) => (
                `Category: ${category}<br>
                Value: ${yValues[index]}<br>
                Cumulative %: ${cumulativePercentage[index].toFixed(2)}%`
            )),
            hoverlabel: {
                bgcolor: this.settings.lineSettings.lineHoverBgColor.value.value,
                font: {
                    color: this.settings.lineSettings.lineHoverFontColor.value.value,
                    size: this.settings.lineSettings.lineHoverFontSize.value
                },
                bordercolor: this.settings.lineSettings.lineHoverBorderColor.value.value
            },
            cliponaxis: false
        };

        /**
         * Chart Layout
         */
        const layout: Partial<Layout> = {
            title: {
                text: "Pareto Chart",
                x: 0.5,
                xanchor: "center",
                yanchor: "top",
                font: {
                    family: "Arial, sans-serif",
                    size: 18,
                    color: "black"
                }
            },

            margin: {
                t: this.settings.marginSettings.marginTop.value,
                b: this.settings.marginSettings.marginBottom.value,
                l: this.settings.marginSettings.marginLeft.value,
                r: this.settings.marginSettings.marginRight.value
            },

            xaxis: {
                title: {
                    text: "Categories",
                    font: {
                        family: this.settings.xAxisSettings.xAxisTitleFontFamily.value,
                        size: this.settings.xAxisSettings.xAxisTitleFontSize.value,
                        color: this.settings.xAxisSettings.xAxisTitleFontColor.value.value
                    }
                },
                tickfont: {
                    family: this.settings.xAxisSettings.xAxisTickFontFamily.value,
                    size: this.settings.xAxisSettings.xAxisTickFontSize.value,
                    color: this.settings.xAxisSettings.xAxisTickFontColor.value.value
                },
                tickangle: -45,
                automargin: true
            },

            yaxis: {
                title: {
                    text: 'Value',
                    font: {
                        family: this.settings.yAxisSettings.yAxisTitleFontFamily.value,
                        size: this.settings.yAxisSettings.yAxisTitleFontSize.value,
                        color: this.settings.yAxisSettings.yAxisTitleFontColor.value.value
                    }
                },
                tickfont: {
                    size: this.settings.yAxisSettings.yAxisTickFontSize.value,
                    color: this.settings.yAxisSettings.yAxisTickFontColor.value.value
                }
            },

            yaxis2: {
                title: {
                    text: 'Cumulative %',
                    font: {
                        family: this.settings.y2AxisSettings.y2AxisTitleFontFamily.value,
                        size: this.settings.y2AxisSettings.y2AxisTitleFontSize.value,
                        color: this.settings.y2AxisSettings.y2AxisTitleFontColor.value.value
                    }
                },
                tickfont: {
                    size: this.settings.y2AxisSettings.y2AxisTickFontSize.value,
                    color: this.settings.y2AxisSettings.y2AxisTickFontColor.value.value
                },
                overlaying: 'y',
                side: 'right',
                range: [0, 100],
                ticksuffix: '%'
            },

            hovermode: "closest",

            bargap: 0.3,

            legend: {
                x: 1.1,
                y: 1,
                xanchor: "left",
                yanchor: "top",
                orientation: "v",
                bordercolor: this.settings.legendSettings.legendBorderColor.value.value,
                borderwidth: this.settings.legendSettings.legendBorderWidth.value,
                font: {
                    family: this.settings.legendSettings.legendFontFamily.value,
                    size: this.settings.legendSettings.legendFontSize.value
                }
            },

            showlegend: this.settings.legendSettings.showLegend.value
        };

        /**
         * Chart Configuration
         */
        const config = {
            responsive: true,
            displayModeBar: false
        }

        // Render the chart using Plotly
        Plotly.newPlot(this.target, [barTrace, cumulativeLineTrace], layout, config);
    };

    /**
     * Returns properties pane formatting model content hierarchies, properties and latest formatting values, Then populate properties pane.
     * This method is called once every time we open properties pane or when the user edit any format property. 
     */
    public getFormattingModel(): powerbi.visuals.FormattingModel {
        return this.formattingSettingsService.buildFormattingModel(this.settings);
    };
}