import React from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';

const BarChart = () => {
  const options = {
    chart: {
      type: 'bar' // Specifies a horizontal bar chart
    },
    title: {
      text: 'My First Highcharts Bar Chart in React'
    },
    xAxis: {
      categories: ['Category A', 'Category B', 'Category C', 'Category D']
    },
    yAxis: {
      title: {
        text: 'Value'
      }
    },
    series: [{
      name: 'Data Series 1',
      data: [10, 20, 15, 25]
    }]
  };

  return (
    <div>
      <HighchartsReact
        highcharts={Highcharts}
        options={options}
      />
    </div>
  );
};

export default BarChart;