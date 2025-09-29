/*
 *  Power BI Visualizations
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
import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";

/**
 * Bar Settings Card
 */
class BarSettings extends formattingSettings.SimpleCard {
    public barColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "barColor",
        displayName: "Bar Color",
        value: { value: "#246ecaff" }
    });

    public barBorderColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "barBorderColor",
        displayName: "Border Color",
        value: { value: "white" }
    });

    public barBorderWidth: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "barBorderWidth",
        displayName: "Border Width",
        value: 1.5
    });

    public barTextColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "barTextColor",
        displayName: "Text Color",
        value: { value: "#2c3e50" }
    });

    public barTextFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "barTextFontSize",
        displayName: "Text Font Size",
        value: 16
    });

    public barHoverBgColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "barHoverBgColor",
        displayName: "Hover Background",
        value: { value: "#d6eaf8" }
    });

    public barHoverFontColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "barHoverFontColor",
        displayName: "Hover Font Color",
        value: { value: "#1b2631" }
    });

    public barHoverFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "barHoverFontSize",
        displayName: "Hover Font Size",
        value: 16
    });

    public barHoverBorderColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "barHoverBorderColor",
        displayName: "Hover Border Color",
        value: { value: "#3498db" }
    });

    public showBarHover: formattingSettings.ToggleSwitch = new formattingSettings.ToggleSwitch({
        name: "showBarHover",
        displayName: "Show Bar Hover",
        value: true
    });

    name: string = "barSettings";
    displayName: string = "Bar Settings";

    public slices: formattingSettings.Slice[] = [
        this.barColor,
        this.barBorderColor,
        this.barBorderWidth,
        this.barTextColor,
        this.barTextFontSize,
        this.barHoverBgColor,
        this.barHoverBorderColor,
        this.barHoverFontColor,
        this.barHoverFontSize,
        this.showBarHover
    ];
};

/**
 * Line Settings Card
 */
class LineSettings extends formattingSettings.SimpleCard {
    public lineColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "lineColor",
        displayName: "Line Color",
        value: { value: "red" }
    });

    public lineWidth: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "lineWidth",
        displayName: "Line Width",
        value: 2
    });

    public markerColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "markerColor",
        displayName: "Marker Color",
        value: { value: "red" }
    });

    public markerSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "markerSize",
        displayName: "Marker Size",
        value: 8
    });

    public markerBorderColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "markerBorderColor",
        displayName: "Marker Border Color",
        value: { value: "#ffffff" }
    });

    public markerBorderWidth: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "markerBorderWidth",
        displayName: "Marker Border Width",
        value: 1,
    });

    public lineTextColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "lineTextColor",
        displayName: "Line Text Color",
        value: { value: "#ff0000" }
    });

    public lineTextFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "lineTextFontSize",
        displayName: "Line Text Font Size",
        value: 12,
    });

    public lineHoverBgColor:formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "lineHoverBgColor",
        displayName: "Line Hover Background Color",
        value: { value: "#fdebd0" }
    });

    public lineHoverFontColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "lineHoverFontColor",
        displayName: "Line Hover Font Color",
        value: { value: "#7e5109" }
    });

    public lineHoverFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "lineHoverFontSize",
        displayName: "Line Hover Font Size",
        value: 16,
    });

    public lineHoverBorderColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "lineHoverBorderColor",
        displayName: "Line Hover Border Color",
        value: { value: "#e74c3c" }
    });

    public showLineHover: formattingSettings.ToggleSwitch = new formattingSettings.ToggleSwitch({
        name: "showLineHover",
        displayName: "Show Line Hover",
        value: true
    });

    name: string = "lineSettings";
    displayName: string = "Line Settings";

    public slices: formattingSettings.Slice[] = [
        this.lineColor,
        this.lineWidth,
        this.markerColor,
        this.markerSize,
        this.markerBorderColor,
        this.markerBorderWidth,
        this.lineTextColor,
        this.lineTextFontSize,
        this.lineHoverBgColor,
        this.lineHoverFontColor,
        this.lineHoverFontSize,
        this.lineHoverBorderColor,
        this.showLineHover
    ];
};

/**
 * Legend Settings Card
 */
class LegendSettings extends formattingSettings.SimpleCard {
    public legendFontFamily: formattingSettings.TextInput = new formattingSettings.TextInput({
        name: "legendFontFamily",
        displayName: "Legend Font Family",
        placeholder: "Arial",
        value: "Arial"
    });

    public legendFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "legendFontSize",
        displayName: "Legend Font Size",
        value: 14
    });

    public legendBorderColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "legendBorderColor",
        displayName: "Border Color",
        value: { value: "orange" }
    });

    public legendBorderWidth: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "legendBorderWidth",
        displayName: "Border Width",
        value: 1
    });

    public showLegend: formattingSettings.ToggleSwitch = new formattingSettings.ToggleSwitch({
        name: "showLegend",
        displayName: "Show Legend",
        value: true
    });

    name: string = "legendSettings";
    displayName: string = "Legend Settings";
    
    public slices: formattingSettings.Slice[] = [
        this.legendFontFamily,
        this.legendFontSize,
        this.legendBorderColor,
        this.legendBorderWidth,
        this.showLegend
    ];
};

/**
 * Margin Settings Card
 */
class MarginSettings extends formattingSettings.SimpleCard {
    public marginTop: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "marginTop",
        displayName: "Top Margin",
        value: 60
    });

    public marginBottom: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "marginBottom",
        displayName: "Bottom Margin",
        value: 60
    });

    public marginLeft: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "marginLeft",
        displayName: "Left Margin",
        value: 40
    });

    public marginRight: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "marginRight",
        displayName: "Right Margin",
        value: 40
    });

    name: string = "marginSettings";
    displayName: string = "Margin Settings";
    
    public slices: formattingSettings.Slice[] = [
        this.marginTop,
        this.marginBottom,
        this.marginLeft,
        this.marginRight
    ];
};

/**
 * X Axis Settings Card
 */
class XAxisSettings extends formattingSettings.SimpleCard {
    public xAxisTitleFontFamily: formattingSettings.TextInput = new formattingSettings.TextInput({
        name: "xAxisTitleFontFamily",
        displayName: "Title Font Family",
        placeholder: "Arial",
        value: "Arial"
    });

    public xAxisTitleFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "xAxisTitleFontSize",
        displayName: "Title Font Size",
        value: 16
    });

    public xAxisTitleFontColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "xAxisTitleFontColor",
        displayName: "Title Font Color",
        value: { value: "#000000" }
    });

    public xAxisTickFontFamily: formattingSettings.TextInput = new formattingSettings.TextInput({
        name: "xAxisTickFontFamily",
        displayName: "Tick Font Family",
        placeholder: "Arial",
        value: "Arial"
    });

    public xAxisTickFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "xAxisTickFontSize",
        displayName: "Tick Font Size",
        value: 16
    });

    public xAxisTickFontColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "xAxisTickFontColor",
        displayName: "Tick Font Color",
        value: { value: "#000000" }
    });

    name: string = "xAxisSettings";
    displayName: string = "X Axis";
    
    public slices: formattingSettings.Slice[] = [
        this.xAxisTitleFontFamily,
        this.xAxisTitleFontSize,
        this.xAxisTitleFontColor,
        this.xAxisTickFontFamily,
        this.xAxisTickFontSize,
        this.xAxisTickFontColor
    ];
}

/**
 * Y Axis Settings Card
 */
class YAxisSettings extends formattingSettings.SimpleCard {
    public yAxisTitleFontFamily: formattingSettings.TextInput = new formattingSettings.TextInput({
        name: "yAxisTitleFontFamily",
        displayName: "Title Font Family",
        placeholder: "Arial",
        value: "Arial"
    });

    public yAxisTitleFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "yAxisTitleFontSize",
        displayName: "Title Font Size",
        value: 14
    });

    public yAxisTitleFontColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "yAxisTitleFontColor",
        displayName: "Title Font Color",
        value: { value: "#000000" }
    });

    public yAxisTickFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "yAxisTickFontSize",
        displayName: "Tick Font Size",
        value: 12
    });

    public yAxisTickFontColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "yAxisTickFontColor",
        displayName: "Tick Font Color",
        value: { value: "#000000" }
    });

    name: string = "yAxisSettings";
    displayName: string = "Y Axis";
    
    public slices: formattingSettings.Slice[] = [
        this.yAxisTitleFontFamily,
        this.yAxisTitleFontSize,
        this.yAxisTitleFontColor,
        this.yAxisTickFontSize,
        this.yAxisTickFontColor
    ];
}

/**
 * Y2 Axis Settings Card
 */
class Y2AxisSettings extends formattingSettings.SimpleCard {
    public y2AxisTitleFontFamily: formattingSettings.TextInput = new formattingSettings.TextInput({
        name: "y2AxisTitleFontFamily",
        displayName: "Title Font Family",
        placeholder: "Arial",
        value: "Arial"
    });

    public y2AxisTitleFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "y2AxisTitleFontSize",
        displayName: "Title Font Size",
        value: 14
    });

    public y2AxisTitleFontColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "y2AxisTitleFontColor",
        displayName: "Title Font Color",
        value: { value: "#000000" }
    });

    public y2AxisTickFontSize: formattingSettings.NumUpDown = new formattingSettings.NumUpDown({
        name: "y2AxisTickFontSize",
        displayName: "Tick Font Size",
        value: 12
    });

    public y2AxisTickFontColor: formattingSettings.ColorPicker = new formattingSettings.ColorPicker({
        name: "y2AxisTickFontColor",
        displayName: "Tick Font Color",
        value: { value: "#000000" }
    });

    name: string = "y2AxisSettings";
    displayName: string = "Y2 Axis";
    
    public slices: formattingSettings.Slice[] = [
        this.y2AxisTitleFontFamily,
        this.y2AxisTitleFontSize,
        this.y2AxisTitleFontColor,
        this.y2AxisTickFontSize,
        this.y2AxisTickFontColor
    ];
}

/**
* visual settings model class
*/
export class VisualFormattingSettingsModel extends formattingSettings.Model {
    public barSettings: BarSettings = new BarSettings();
    public lineSettings: LineSettings = new LineSettings();
    public legendSettings: LegendSettings = new LegendSettings();
    public marginSettings: MarginSettings = new MarginSettings();
    public xAxisSettings: XAxisSettings = new XAxisSettings();
    public yAxisSettings: YAxisSettings = new YAxisSettings();
    public y2AxisSettings: Y2AxisSettings = new Y2AxisSettings();

    public cards: formattingSettings.SimpleCard[] = [
        this.barSettings,
        this.lineSettings,
        this.legendSettings,
        this.marginSettings,
        this.xAxisSettings,
        this.yAxisSettings,
        this.y2AxisSettings
    ];
};