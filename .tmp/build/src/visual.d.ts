import powerbi from "powerbi-visuals-api";
import "./../style/visual.less";
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import IVisual = powerbi.extensibility.visual.IVisual;
/**
 * Main Visual Class for rendering Pareto Chart
 */
export declare class Visual implements IVisual {
    private target;
    private chartContainer;
    private settings;
    private formattingSettingsService;
    /**
     * Constructor - initializes target element and chart container
     */
    constructor(options: VisualConstructorOptions);
    /**
     * Called when visual updates (data refresh, resize, settings change, etc.)
     */
    update(options: VisualUpdateOptions): void;
    /**
     * Returns properties pane formatting model content hierarchies, properties and latest formatting values, Then populate properties pane.
     * This method is called once every time we open properties pane or when the user edit any format property.
     */
    getFormattingModel(): powerbi.visuals.FormattingModel;
}
