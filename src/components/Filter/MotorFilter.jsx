import { useState, useContext } from "react";
import {
  FormControl, InputLabel, Select, MenuItem, Checkbox, ListItemText, Box, Chip
} from "@mui/material";
import { DateFilterContext } from "../../pages/Home"; // Adjust the import path as necessary

const OPTIONS = ["MTR-01", "MTR-02", "MTR-03", "MTR-04", "MTR-05"];

export default function MultiSelect() {
  const {motorValue, setMotorValue} = useContext(DateFilterContext); // array of strings
    

  const handleChange = (event) => {
    setMotorValue(event.target.value);
    console.log("Selected motors:", event.target.value);
  }
  return (
    <Box display="flex" justifyContent="flex-start">
    <FormControl fullWidth size="small" sx={{ mt: 1, width: 300, mr: 'auto'}}>
      <InputLabel id="machine-label">Motors</InputLabel>
      <Select
        labelId="machine-label"
        label="Motors"
        multiple
        value={motorValue}
        onChange={handleChange}
        // Show chips for selected values
        renderValue={(selected) => (
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {selected.map((v) => <Chip key={v} label={v} />)}
          </Box>
        )}
        MenuProps={{ PaperProps: { style: { maxHeight: 280 } } }}
      >

        {OPTIONS.map((opt) => (//this is to create the dropdown menu
          <MenuItem key={opt} value={opt}>
            <Checkbox checked={motorValue.indexOf(opt) > -1} />
            <ListItemText primary={opt} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
    </Box>
  );
}