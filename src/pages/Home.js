import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { useState, useMemo, createContext } from 'react';
import WebSocketClient from '../services/WebSocket';
import MotorAlertTable from './MotorAlertTable';
import DateFilter from '../components/Filter/DateFilter';
import ColumnBar from './ColumnBar';
import hmgics_logo from '../resources/hmgics_logo.jpg';
import RestAPI from '../services/RestAPI';
import dayjs from "dayjs";
import TableViewIcon from '@mui/icons-material/TableView';
import BarChartIcon from '@mui/icons-material/BarChart';
import AlertPane from '../components/Pane/AlertPane';
import MotorFilter from '../components/Filter/MotorFilter';

const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    variants: [
      {
        props: ({ open }) => open,
        style: {
          transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: 0,
        },
      },
    ],
  }),
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme }) => ({
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(['margin', 'width'], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: 'flex-end',
}));

export const MotorNotificationStateContext = createContext(); // context for web socket messages
export const DateFilterContext = createContext(); // context for date in rest api call



export default function PersistentDrawerLeft() {
  const [view, setView] = useState("motor"); // motor or daily
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState([]); // the message from the websocket, this contains the motor notification data
  const [recoveredMsg, setRecoveredMsg] = useState(""); // for recovered messages
  const [startDateTimeUtC, setStartDateTimeUtc] = useState(dayjs().startOf("day").format("YYYY-MM-DDTHH:mm:ss[Z]"));
  const [endDateTimeUtc, setEndDateTimeUtc] = useState(dayjs().format("YYYY-MM-DDTHH:mm:ss[Z]"));
  const [data, setData] = useState(null);  // Store fetched data
  const [motorValue, setMotorValue] = useState([]); // array of motor for request 

  const motorCtx = useMemo(() => ({ messages, setMessages, recoveredMsg, setRecoveredMsg }), [messages, recoveredMsg]);
  const dateCtx = useMemo(
    () => ({ startDateTimeUtC, setStartDateTimeUtc, endDateTimeUtc, setEndDateTimeUtc, data, setData, motorValue, setMotorValue }),
    [startDateTimeUtC, endDateTimeUtc, data, motorValue]
  );

  const showMotor = () => {
    setView("motor");
    // Optional: clear previous table items when revisiting
    // setMessages([]);
  };
  const showDaily = () => setView("daily");

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              {
                mr: 2,
              },
              open && { display: 'none' },
            ]}
          >
            <MenuIcon />
          </IconButton>
          <Box display='flex' flexGrow={1}><Box component="img" src={hmgics_logo} alt={""} sx={{ width: 60, height: 60, mr: 1 }} /><Typography variant="h6" noWrap>HMGICS Motor Notification Dashboard</Typography></Box>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === 'ltr' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {['Motor Notification'].map((text, index) => (
            <ListItem onClick={showMotor} key={text} disablePadding>
              <ListItemButton>
                <ListItemIcon>
                  <TableViewIcon />
                </ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          {['Bar Chart'].map((text, index) => (
            <ListItem onClick={showDaily} key={text} disablePadding>
              <ListItemButton >
                <ListItemIcon>
                  <BarChartIcon />
                </ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
      <Main open={open}>
        <DrawerHeader />

        {view === "motor" ? (// switch the view between motor and daily
          <section key="motor">
            <MotorNotificationStateContext.Provider value={motorCtx}>
              {/* Give WebSocketClient its own key as an extra guarantee to re-run effect */}
              <WebSocketClient key="ws-motor" />
              <MotorAlertTable />
              <AlertPane/>
            </MotorNotificationStateContext.Provider>
          </section>
        ) : (
          <section key="daily">
            <DateFilterContext.Provider value={dateCtx}>
              <DateFilter />
              <MotorFilter />
              <RestAPI />
              <ColumnBar />
            </DateFilterContext.Provider>
          </section>
        )}

        {/* <AlertPane/> */}


      </Main>
    </Box>
  );
}
