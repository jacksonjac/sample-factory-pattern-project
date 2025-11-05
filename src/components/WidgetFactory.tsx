import React from "react";
// IMPORT your published Button component from npm package
// Replace `ui-lib` with your actual package name if different
import { Button } from '@abhimanew2000/react-button-factory';
type FactoryProps = {
  widgets: any[];
  actionHandler: (name: string, payload?: any) => void;
};

const WidgetFactory: React.FC<FactoryProps> = ({ widgets, actionHandler }) => {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      {widgets.map((w, i) => {
        const type = w.Type || w.type;
        const props = w.Props || w.props || {};

        switch (type) {
          case "Button":
            // map JSON props to component props. Many libraries accept different props,
            // so adapt names. Here we expect `label` and `variant`.
            return (
              <div key={i}>
                <Button
                  variant={props.variant}
                  // when button clicked, call actionHandler with action from JSON
                  onClick={() => {
                    if (props.action) actionHandler(props.action, { widget: w });
                    if (props.onClick) {
                      // optional: if JSON provided inline JS name to call
                      actionHandler(props.onClick, { widget: w });
                    }
                  }}
                >
                  {props.label ?? "Button"}
                </Button>
              </div>
            );

          // if you had custom Card component from npm:
          // case "Card": return <Card {...props} key={i} />;

          default:
            return (
              <div key={i} style={{ padding: 8, border: "1px dashed #ddd" }}>
                Unknown widget: {String(type)}
              </div>
            );
        }
      })}
    </div>
  );
};

export default WidgetFactory;
