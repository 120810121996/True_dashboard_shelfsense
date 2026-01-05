import React from 'react';
import Plot from 'react-plotly.js';

export const ResponsivePlot = ({ data, layout, config, ...props }) => {
  const defaultLayout = {
    autosize: true,
    margin: { t: 40, r: 30, b: 40, l: 50 },
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: { family: 'Roboto, sans-serif' },
    ...layout,
  };

  const defaultConfig = {
    displayModeBar: false,
    displaylogo: false,
    responsive: true,
    ...config,
  };

  return (
    <Plot
      data={data}
      layout={defaultLayout}
      config={defaultConfig}
      style={{ width: '100%', height: '100%' }}
      useResizeHandler
      {...props}
    />
  );
};