// src/components/DateTimeRange.js
import * as React from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { Stack, TextField } from "@mui/material";
import { useContext, useState } from "react";
import { DateFilterContext } from "../../pages/Home"; // Adjust the import path as necessary

dayjs.extend(utc);
dayjs.extend(timezone);

//export const DateFilterContext = React.createContext(); // context for date in rest api call

// export default function DateTimeRange() {
//     const [startDateTime, setStartDateTime] = useState(dayjs().startOf("day"));
//     const [endDateTime, setEndDateTime] = useState(dayjs());
//     const { setStartDateTimeUtc, setEndDateTimeUtc} = useContext(DateFilterContext);

//     return (
//         <LocalizationProvider dateAdapter={AdapterDayjs}>
//             <Stack spacing={3} direction="row">
//                 <DateTimePicker
//                     label="Start Date & Time"
//                     value={startDateTime}
//                     onChange={(startValue) => setStartDateTime(startValue)}
//                     onAccept={(startValue) => setStartDateTimeUtc(startValue.format("YYYY-MM-DDTHH:mm:ss[Z]"))}
//                     renderInput={(params) => <TextField {...params} />}
//                 />

//                 <DateTimePicker
//                     label="End Date & Time"
//                     value={endDateTime}
//                     onChange={(endValue) => setEndDateTime(endValue)}
//                     onAccept={(endValue) => setEndDateTimeUtc(endValue.format("YYYY-MM-DDTHH:mm:ss[Z]"))}
//                     renderInput={(params) => <TextField {...params} />}
//                 />
//             </Stack>
//         </LocalizationProvider>
//     );

// }
export default function DateTimeRange() {
    const now = dayjs(); // used for max bounds
    const endMax = now.add(1, "minute"); // allow end date tiem to be 1 minute later for the end date time
    const [startDateTime, setStartDateTime] = useState(dayjs().startOf("day"));
    const [endDateTime, setEndDateTime] = useState(dayjs());
    const { setStartDateTimeUtc, setEndDateTimeUtc } = useContext(DateFilterContext);

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Stack spacing={3} direction="row">
                <DateTimePicker

                    label="Start Date & Time"
                    value={startDateTime}
                    timeSteps={{ minutes: 1, seconds: 0 }}
                    // Block future & enforce start <= end
                    disableFuture
                    maxDateTime={endDateTime && endDateTime.isBefore(now) ? endDateTime : now}
                    onChange={(v) => {
                        if (!v) return;
                        // hard guard in case user types manually
                        let next = v;
                        if (next.isAfter(now)) next = now;
                        if (endDateTime && next.isAfter(endDateTime)) next = endDateTime;
                        setStartDateTime(next);
                    }}
                    onAccept={(v) => {
                        if (!v) return;
                        const s = v.isAfter(now) ? now : v;
                        const clamped = endDateTime && s.isAfter(endDateTime) ? endDateTime : s;
                        // format as UTC (Z)
                        setStartDateTimeUtc(clamped.utc().format("YYYY-MM-DDTHH:mm:ss[Z]"));
                    }}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            error={!!(startDateTime && endDateTime && startDateTime.isAfter(endDateTime))}
                            helperText={
                                startDateTime && endDateTime && startDateTime.isAfter(endDateTime)
                                    ? "Start must be before or equal to End"
                                    : ""
                            }
                        />
                    )}

                />

                <DateTimePicker
                    label="End Date & Time"
                    value={endDateTime}
                    timeSteps={{ minutes: 1, seconds: 0 }}
                    // Block future & enforce end >= start

                    minDateTime={startDateTime}
                    maxDateTime={endMax}
                    onChange={(v) => {
                        if (!v) return;
                        let next = v;
                        if (next.isAfter(endMax)) next = endMax;
                        if (startDateTime && next.isBefore(startDateTime)) next = startDateTime;
                        setEndDateTime(next);
                    }}
                    onAccept={(v) => {
                        if (!v) return;
                        // clamp to [startDateTime, now]
                        let e = v.isAfter(endMax) ? now : v;
                        if (startDateTime && e.isBefore(startDateTime)) e = startDateTime;
                        setEndDateTimeUtc(e.utc().format("YYYY-MM-DDTHH:mm:ss[Z]"));

                    }}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            error={!!(startDateTime && endDateTime && endDateTime.isBefore(startDateTime))}
                            helperText={
                                startDateTime && endDateTime && endDateTime.isBefore(startDateTime)
                                    ? "End must be after or equal to Start"
                                    : ""
                            }
                        />
                    )}
                />
            </Stack>
        </LocalizationProvider>
    );
}