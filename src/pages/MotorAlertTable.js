import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { MotorNotificationStateContext } from './Home';
import { useContext } from 'react';
import tz from "dayjs/plugin/timezone";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

dayjs.extend(tz);
dayjs.extend(utc);

export default function CustomizedTables() {
  const { messages } = useContext(MotorNotificationStateContext);
  const rows = messages?.motorNotifications ?? [];
  return (
    <div>
      <h2>Motor Alert Notifications</h2>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Motor ID</StyledTableCell>
              <StyledTableCell align="center">Alert Type</StyledTableCell>
              <StyledTableCell align="center">Sensor Type</StyledTableCell>
              <StyledTableCell align="center">Value</StyledTableCell>
              <StyledTableCell align="center">TimestampZ</StyledTableCell>
              <StyledTableCell align="center">Local Time</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <StyledTableRow key={row.motorId + row.sensorType} 
              sx={{
                backgroundColor: row.alertType.includes("VERY") ? 'rgba(180, 10, 30, 0.16)' : 'rgba(212, 227, 43, 0.16)'
                
              }}
              >
                <StyledTableCell component="th" scope="row">
                  {row.motorId}
                </StyledTableCell>
                <StyledTableCell align="center">{row.alertType}</StyledTableCell>
                <StyledTableCell align="center">{row.sensorType}</StyledTableCell>
                <StyledTableCell align="center">{row.value} {row.sensorType.includes("TEMPERATURE") ? <span>°C</span> : "g"}</StyledTableCell>
                <StyledTableCell align="center">{row.timestamp}  </StyledTableCell>
                <StyledTableCell align="center">{dayjs.utc(row.timestamp).tz(dayjs.tz.guess()).format()}</StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
