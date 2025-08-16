import logo from './logo.svg';
import './App.css';
import Home from './pages/Home';
import MotorAlertTable from './pages/MotorAlertTable';
import WebSocketClient from './services/WebSocket';
import DateFilter from './components/Filter/DateFilter';
import BarChart from './pages/BarChart';
import ColumnBar from './pages/ColumnBar';
import AlertPane from './components/Pane/AlertPane';


function App() {
  return (
    <div className="App">

      {/* <WebSocketClient /> */}

      <Home />

      {/* <AlertPane /> */}


      {/* <DateFilter /> */}

      {/* <BarChart/> */}

      {/* <ColumnBar/> */}
    </div>
  );
}

export default App;
