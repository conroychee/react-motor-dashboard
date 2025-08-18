// src/components/DateTimeRange.js
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import { Stack } from "@mui/material";
import { useContext, useState ,useMemo } from "react";
import { DateFilterContext } from "../../pages/Home"; // Adjust the import path as necessary

dayjs.extend(utc);
dayjs.extend(timezone);

export default function DateTimeRange() {
  const [now, setNow] = useState(() => dayjs());           // mutable "now"
  const endMax = useMemo(() => now.add(1, "minute"), [now]); // always now+1m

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
          disableFuture
          maxDateTime={endDateTime && endDateTime.isBefore(now) ? endDateTime : now}
          onOpen={() => setNow(dayjs())} //refresh endMax trigger
          onChange={(v) => {
            if (!v) return;
            let next = v;
            if (next.isAfter(now)) next = now;
            if (endDateTime && next.isAfter(endDateTime)) next = endDateTime;
            setStartDateTime(next);
          }}
          onAccept={(v) => {
            if (!v) return;
            const s = v.isAfter(now) ? now : v;
            const clamped = endDateTime && s.isAfter(endDateTime) ? endDateTime : s;
            setStartDateTimeUtc(clamped.utc().format("YYYY-MM-DDTHH:mm:ss[Z]"));
          }}
        />

        <DateTimePicker
          label="End Date & Time"
          value={endDateTime}
          timeSteps={{ minutes: 1, seconds: 0 }}
          minDateTime={startDateTime}
          maxDateTime={endMax}   //  use refreshed endMax
          onOpen={() => setNow(dayjs())} // when the datetime picker opened, refresh endMax trigger
          onChange={(v) => {
            if (!v) return;
            let next = v;
            if (next.isAfter(endMax)) next = endMax;  // clamp to endMax
            if (startDateTime && next.isBefore(startDateTime)) next = startDateTime;
            setEndDateTime(next);
          }}
          onAccept={(v) => {
            if (!v) return;
            let e = v.isAfter(endMax) ? endMax : v;   //clamp using endMax
            if (startDateTime && e.isBefore(startDateTime)) e = startDateTime;
            setEndDateTimeUtc(e.utc().format("YYYY-MM-DDTHH:mm:ss[Z]"));
          }}
        />
      </Stack>
    </LocalizationProvider>
  );
}