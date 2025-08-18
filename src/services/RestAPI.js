import { useEffect, useContext } from 'react';
import { DateFilterContext } from '../pages/Home'; // Adjust the import path as necessary

function RestAPI(url, body) {

    const {startDateTimeUtC, endDateTimeUtc, motorValue ,setData} = useContext(DateFilterContext);

    useEffect(() => {
        console.log("Fetching data from API...");
        console.log("Start DateTime:", startDateTimeUtC);
        console.log("End DateTime:", endDateTimeUtc);
        fetch("http://localhost:8082/api/dailyCount", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "startDateTime": startDateTimeUtC,
                "endDateTime": endDateTimeUtc,
                "motorList": motorValue // Include motorValue in the request body
            })
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                console.log("Response from server:", data);
                setData(data);
            })
            .catch((error) => {
                console.error("Error sending POST request:", error);
            });
    }, [startDateTimeUtC, endDateTimeUtc, motorValue, setData]);


}

export default RestAPI