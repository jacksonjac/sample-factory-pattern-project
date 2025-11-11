import React from "react";
import { Button } from "@abhimanew2000/react-button-factory";
import { KendoDataGrid } from "@abhimanew2000/react-kendo-datagrid";

type FactoryProps = {
  widgets: any[];
  actionHandler: (name: string, payload?: any) => void;
};

const WidgetFactory: React.FC<FactoryProps> = ({ widgets, actionHandler }) => {
  const buttons = widgets.filter((w) => (w.Type || w.type) === "Button");

  const grids = widgets.filter((w) => (w.Type || w.type) === "Grid");

  return (
    <div>
      
   
      {buttons.map((w, i) => {
        const props = w.Props || {};
        return (
          <div key={i} style={props.Style}>
            <Button
            key={i}
           config={props}
            onClick={() => props.action && actionHandler(props.action, { widget: w })}
          >
            {props.label}
            </Button>
          </div>
         
        );
      })}

 
      {grids.map((w, i) => {
        const props = w.Props || {};

       
        const gridConfig = props.config;

        return (
          <div key={i} style={props.Style}>
            <KendoDataGrid config={gridConfig} />
          </div>
        );
      })}

    
     
    </div>
  );
};

export default WidgetFactory;
