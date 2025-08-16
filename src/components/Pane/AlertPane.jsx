// AlertBanner.jsx
import { Snackbar, Alert } from "@mui/material";
import { useState, useCallback, useContext, useEffect, useRef } from "react";
import { MotorNotificationStateContext } from "../../pages/Home";


export default function AlertBanner({
  autoHideMs = 2000,
  anchorOrigin = { vertical: "bottom", horizontal: "center" },
}) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(false), []);
  const hide = (_, reason) => {
    if (reason === "clickaway") return; // ignore outside clicks
    setOpen(false);
  };

  const { messages} = useContext(MotorNotificationStateContext);
  const enableAfter = useRef(Date.now() + 1000); // 3s grace
  const [alertMessage, setAlertMessage] = useState("Motor Alert!");
  const [severity, setSeverity] = useState("error");

  // inside the effect, before setOpen(true):

  useEffect(() => {
    if (Date.now() < enableAfter.current)
      return; // put a delay so it won't show after first render with messages arrived
    console.log("AlertBanner messages:", messages);
    if (messages != null && Object.hasOwn(messages, "recoveredMsg")) {
      setAlertMessage(messages.recoveredMsg);
      console.log("AlertBanner recoveredMsg:", messages.recoveredMsg);
      setSeverity("success");
    }
    else {
      console.log("Set motor to alert!")
      setSeverity("error");
      setAlertMessage("Motor Aler!");
    }



    setOpen(true);
  }, [messages]);

  // useEffect(() => {
  //   if(recoveredMsg == null)
  //     return;

  //   setAlertMessage(recoveredMsg.recoveredMsg);
  //   setOpen(true);

  // }, [recoveredMsg]);


  // Expose show() to parent by returning element + trigger
  return (
    <>
      <button onClick={show} style={{ display: "none" }} aria-hidden /> {/* optional trigger */}
      <Snackbar
        open={open}
        onClose={hide}
        autoHideDuration={autoHideMs}
        anchorOrigin={anchorOrigin}
      >
        <Alert
          onClose={hide}
          severity={severity}
          variant="filled"
          elevation={6}
          sx={{ width: "100%" }}
        >
          {alertMessage}
        </Alert>
      </Snackbar>
    </>
  );
}
