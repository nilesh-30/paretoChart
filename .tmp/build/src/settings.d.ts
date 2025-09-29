import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";
/**
 * Bar Settings Card
 */
declare class BarSettings extends formattingSettings.SimpleCard {
    barColor: formattingSettings.ColorPicker;
    barBorderColor: formattingSettings.ColorPicker;
    barBorderWidth: formattingSettings.NumUpDown;
    barTextColor: formattingSettings.ColorPicker;
    barTextFontSize: formattingSettings.NumUpDown;
    barHoverBgColor: formattingSettings.ColorPicker;
    barHoverFontColor: formattingSettings.ColorPicker;
    barHoverFontSize: formattingSettings.NumUpDown;
    barHoverBorderColor: formattingSettings.ColorPicker;
    showBarHover: formattingSettings.ToggleSwitch;
    name: string;
    displayName: string;
    slices: formattingSettings.Slice[];
}
/**
 * Line Settings Card
 */
declare class LineSettings extends formattingSettings.SimpleCard {
    lineColor: formattingSettings.ColorPicker;
    lineWidth: formattingSettings.NumUpDown;
    markerColor: formattingSettings.ColorPicker;
    markerSize: formattingSettings.NumUpDown;
    markerBorderColor: formattingSettings.ColorPicker;
    markerBorderWidth: formattingSettings.NumUpDown;
    lineTextColor: formattingSettings.ColorPicker;
    lineTextFontSize: formattingSettings.NumUpDown;
    lineHoverBgColor: formattingSettings.ColorPicker;
    lineHoverFontColor: formattingSettings.ColorPicker;
    lineHoverFontSize: formattingSettings.NumUpDown;
    lineHoverBorderColor: formattingSettings.ColorPicker;
    showLineHover: formattingSettings.ToggleSwitch;
    name: string;
    displayName: string;
    slices: formattingSettings.Slice[];
}
/**
 * Legend Settings Card
 */
declare class LegendSettings extends formattingSettings.SimpleCard {
    legendFontFamily: formattingSettings.TextInput;
    legendFontSize: formattingSettings.NumUpDown;
    legendBorderColor: formattingSettings.ColorPicker;
    legendBorderWidth: formattingSettings.NumUpDown;
    showLegend: formattingSettings.ToggleSwitch;
    name: string;
    displayName: string;
    slices: formattingSettings.Slice[];
}
/**
 * Margin Settings Card
 */
declare class MarginSettings extends formattingSettings.SimpleCard {
    marginTop: formattingSettings.NumUpDown;
    marginBottom: formattingSettings.NumUpDown;
    marginLeft: formattingSettings.NumUpDown;
    marginRight: formattingSettings.NumUpDown;
    name: string;
    displayName: string;
    slices: formattingSettings.Slice[];
}
/**
 * X Axis Settings Card
 */
declare class XAxisSettings extends formattingSettings.SimpleCard {
    xAxisTitleFontFamily: formattingSettings.TextInput;
    xAxisTitleFontSize: formattingSettings.NumUpDown;
    xAxisTitleFontColor: formattingSettings.ColorPicker;
    xAxisTickFontFamily: formattingSettings.TextInput;
    xAxisTickFontSize: formattingSettings.NumUpDown;
    xAxisTickFontColor: formattingSettings.ColorPicker;
    name: string;
    displayName: string;
    slices: formattingSettings.Slice[];
}
/**
 * Y Axis Settings Card
 */
declare class YAxisSettings extends formattingSettings.SimpleCard {
    yAxisTitleFontFamily: formattingSettings.TextInput;
    yAxisTitleFontSize: formattingSettings.NumUpDown;
    yAxisTitleFontColor: formattingSettings.ColorPicker;
    yAxisTickFontSize: formattingSettings.NumUpDown;
    yAxisTickFontColor: formattingSettings.ColorPicker;
    name: string;
    displayName: string;
    slices: formattingSettings.Slice[];
}
/**
 * Y2 Axis Settings Card
 */
declare class Y2AxisSettings extends formattingSettings.SimpleCard {
    y2AxisTitleFontFamily: formattingSettings.TextInput;
    y2AxisTitleFontSize: formattingSettings.NumUpDown;
    y2AxisTitleFontColor: formattingSettings.ColorPicker;
    y2AxisTickFontSize: formattingSettings.NumUpDown;
    y2AxisTickFontColor: formattingSettings.ColorPicker;
    name: string;
    displayName: string;
    slices: formattingSettings.Slice[];
}
/**
* visual settings model class
*/
export declare class VisualFormattingSettingsModel extends formattingSettings.Model {
    barSettings: BarSettings;
    lineSettings: LineSettings;
    legendSettings: LegendSettings;
    marginSettings: MarginSettings;
    xAxisSettings: XAxisSettings;
    yAxisSettings: YAxisSettings;
    y2AxisSettings: Y2AxisSettings;
    cards: formattingSettings.SimpleCard[];
}
export {};
