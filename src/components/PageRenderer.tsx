import React from "react";
import WidgetFactory from "./WidgetFactory";

type PageRendererProps = {
  widgets: any[];
  actionHandler: (name: string, payload?: any) => void;
};

const PageRenderer: React.FC<PageRendererProps> = ({ widgets, actionHandler }) => {
  return (
    <div>
      <WidgetFactory widgets={widgets} actionHandler={actionHandler} />
    </div>
  );
};

export default PageRenderer;
