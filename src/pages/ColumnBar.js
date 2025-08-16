import React, { useEffect, useState, useContext } from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import { DateFilterContext } from '../pages/Home'; // Adjust the import path as necessary


const ColumnBar = () => {
    const { data } = useContext(DateFilterContext);
    const [categories, setCategories] = useState([]);
    const [series, setSeries] = useState({});


    useEffect(() => {
        console.log("Data received from API:", data);
        if (!data) return; // Ensure data is available before proceeding
        setCategories(data.categories); // Assuming 'date' is a field in your data
        setSeries(data.series); // Assuming 'series' is a field in your data

    }, [data])


    const options = {
        credits: {
            enabled: true,
            text: 'HMGICS'
        },
        chart: {
            type: 'column'
        },
        title: {
            text: 'Motor Notification Count'
        },
        subtitle: {
            text:
                'Source: <a>HMGICS</a>'
        },
        xAxis: {
            categories: categories,
            crosshair: true,
            accessibility: {
                description: 'Motor Notification Count by Date',
            }
        },
        yAxis: {
            min: 0,
            title: {
                text: 'Count of Notifications'
            }
        },
        tooltip: {
            valueSuffix: ' (1000 MT)'
        },
        plotOptions: {
            column: {
                pointPadding: 0.2,
                borderWidth: 0
            }
        },
        series: series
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

export default ColumnBar;