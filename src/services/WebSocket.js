// src/components/WebSocketClient.js
import React, { useEffect, useState, useContext, useRef } from 'react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { MotorNotificationStateContext } from '../pages/Home'; // Adjust the import path as necessary



// const WebSocketClient = () => {
//   //const {messages, setMessages} = useContext(MotorNotificationStateContext);

//   const {messages, setMessages} = useState(null)
//   const [loading, setLoading] = useState(true);
//   const [stompClient, setStompClient] = useState(null);

//   useEffect(() => {
//     const socket = new SockJS('http://localhost:8082/ws');
//     const client = new Client({
//       webSocketFactory: () => socket,
//       reconnectDelay: 5000,
//       onConnect: () => {
//         console.log('Connected to WebSocket');

//         client.subscribe('/topic/notifications', (message) => {
//           setMessages(JSON.parse(message.body));
//         });

//         client.subscribe('/client/queue/init', (message) => {
//           setMessages(JSON.parse(message.body));
//           setLoading(false);
//         });

//         // Optionally send a message after connection
//         // client.publish({
//         //   destination: '/app/send',
//         //   body: 'Hello from React client!',
//         // }); 

//         client.publish({destination: '/app/init', body: ''});


//       },
//       onStompError: (frame) => {
//         console.error('Broker error: ', frame.headers['message']);
//       },
//     });

//     client.activate();
//     setStompClient(client);

//     return () => {
//       client.deactivate();
//     };
//   }, []);

//    if (loading) {
//     return <div style={{ padding: 16 }}>Loading initial data…</div>;
//   }

//   return (
//     <div>
//       <h2>WebSocket Messages</h2>
//       {messages}
//       {/* <ul>
//         {messages.map((msg, idx) => <li key={idx}>{msg}</li>)}
//       </ul> */}
//     </div>
//   );
// };

// export default WebSocketClient;


// export default function WebSocketClient(onInit, onLive) {
//   //const {messages, setMessages} = useContext(MotorNotificationStateContext);
//   const {messages, setMessages} = useState(null)
//   const clientRef = useRef(null);
//   const connectedOnce = useRef(false); // avoid double-connect in React 18 dev

//   useEffect(() => {
//     if (connectedOnce.current) return;
//     connectedOnce.current = true;

//     // Wait one more frame AFTER first paint
//     const raf = requestAnimationFrame(() => {
//       const client = new Client({
//         // If your Spring endpoint registered "/ws" with SockJS:
//         webSocketFactory: () => new SockJS('http://localhost:8082/ws'),
//         // If you use native WS instead, comment above and use:
//         // brokerURL: "ws://localhost:8080/ws",

//         reconnectDelay: 3000,
//         heartbeatIncoming: 10000,
//         heartbeatOutgoing: 10000,
//         debug: (s) => console.log("[STOMP]", s),
        
//         onConnect: () => {
//           // 1) Subscribe first (so you don’t miss the first message)
//           client.subscribe("/topic/alerts", (msg) => {
//             onLive(setMessages(JSON.parse(msg.body)));
//             console.log("Received live message:", msg.body);
//           });
//           client.subscribe("/client/queue/init", (msg) => {
//             onInit(setMessages(JSON.parse(msg.body))); 
//             console.log("Received live message:", msg.body);// snapshot list
//           });

//           // 2) Then request the snapshot (if using the INIT pattern)
//           client.publish({ destination: "/app/init", body: "" });
//         },

//         onStompError: (f) => console.error("Broker error", f.headers, f.body),
//         onWebSocketError: (e) => console.error("WS error", e),
//       });

//       client.activate();
//       clientRef.current = client;
//     });

//     return () => {
//       cancelAnimationFrame(raf);
//       if (clientRef.current) clientRef.current.deactivate();
//       clientRef.current = null;
//     };
//   }, [onInit, onLive]);
// }


// const WebSocketClient = () => {
//   const [messages, setMessages] = useState(null);   // [] if you expect an array
//   const [loading, setLoading] = useState(true);
//   const clientRef = useRef(null);
//   const connectedOnce = useRef(false); // avoid double-connect in React 18 dev

//   useEffect(() => {
//   console.log("Connecting to WebSocket…");

//   const client = new Client({
//     webSocketFactory: () => new SockJS("http://localhost:8082/ws"),
//     reconnectDelay: 5000,
//     debug: (s) => console.log("[STOMP]", s),

//     onConnect: () => {
//       console.log("Connected to WebSocket");

//       client.subscribe("/topic/notifications", (frame) => {
//         const data = JSON.parse(frame.body);
//         setMessages(JSON.parse(frame.body));
//       });

//       // if you configured user destinations, this is usually /user/queue/init
//       client.subscribe("/client/queue/init", (frame) => {
//         const snapshot = JSON.parse(frame.body);
//         setMessages(snapshot);
//         setLoading(false);
//       });

//       client.publish({ destination: "/app/init", body: "" });
//     },

//     onStompError: (f) => console.error("Broker error:", f.headers?.message, f.body),
//     onWebSocketError: (e) => console.error("WS error:", e),
//   });

//   console.log("Activating STOMP client…");
//   client.activate();
//   clientRef.current = client;

//   return () => {
//     clientRef.current?.deactivate();
//     clientRef.current = null;
//   };
// }, []);

//   if (loading) {
//     return <div style={{ padding: 16 }}>Loading initial data…</div>;
//   }

//   // Render properly: map arrays or pretty-print objects
//   return (
//     <div>
//       {messages ? (
//         <div>
//           <h2>WebSocket Messages</h2>
//           <pre>{JSON.stringify(messages, null, 2)}</pre>
//         </div>
//       ) : (
//         <div>No messages received yet.</div>
//       )}
//     </div>
//   );
// };

// export default WebSocketClient;


// export default function WebSocketClient() {
//   const {messages, setMessages} = useContext(MotorNotificationStateContext);
//   //const [messages, setMessages] = useState([]);   // keep as array
//   const [ready, setReady] = useState(false);      // gate UI until snapshot arrives
//   const clientRef = useRef(null);

//   useEffect(() => {
//     const client = new Client({
//       // Use SockJS if your server registered .withSockJS() on /ws
//       webSocketFactory: () => new SockJS("http://localhost:8082/ws"),
//       // If native WS (no SockJS), use: brokerURL: "ws://localhost:8082/ws",
//       reconnectDelay: 3000,
//       // debug: (s) => console.log("[STOMP]", s),

//       onConnect: () => {
//         // 1) SUBSCRIBE FIRST so you don't miss the first message
//         client.subscribe("/topic/notifications", (frame) => {
//           const item = JSON.parse(frame.body);
//           // IMMUTABLE update -> creates a new array so React re-renders
//           setMessages(item);
//         });

//         // Usually /user/queue/init if you used setUserDestinationPrefix("/user")
//         client.subscribe("/client/queue/init", (frame) => {
//           console.log("I have received data");
//           const snapshot = JSON.parse(frame.body);
//           setMessages(snapshot);
//           setReady(true); // triggers re-render to show main UI
//           console.log("Received snapshot:", snapshot);
//         });

//         // 2) THEN request snapshot
//         client.publish({ destination: "/app/init", body: "" });
//       },

//       onStompError: (f) => console.error("STOMP error:", f.headers?.message, f.body),
//       onWebSocketError: (e) => console.error("WS error:", e),
//     });

//     client.activate();
//     clientRef.current = client;

//     return () => {
//       clientRef.current?.deactivate();
//       clientRef.current = null;
//     };
//   }, []); 

  // Render a loader until the first message (snapshot) arrives
  // if (!ready) return <div style={{ padding: 16 }}>Loading initial data…</div>;

  // // Render updates on every state change
  // return (
  //   <div style={{ padding: 16 }}>
  //   {JSON.stringify(messages)}
  //   </div>
  // );

// components/WebSocketClient.jsx
// import React, { useEffect, useContext, useRef, useState } from "react";
// import SockJS from "sockjs-client";
// import { Client } from "@stomp/stompjs";
// import { MotorNotificationStateContext } from "../pages/Home";

export default function WebSocketClient() {
  const { setMessages, setRecoveredMsg } = useContext(MotorNotificationStateContext);
  const clientRef = useRef(null);

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS("http://localhost:8082/ws"),
      reconnectDelay: 3000,

      onConnect: () => {
        // live updates (single message)
        client.subscribe("/topic/notifications", (frame) => {
          console.log("Received live message:", frame.body);
          const item = JSON.parse(frame.body);
           setMessages(item)// check if 'recovered' exists
          // IMMUTABLE append/prepend:
        });

        // initial snapshot (array)
        client.subscribe("/client/queue/init", (frame) => {
          const snapshot = JSON.parse(frame.body); // should be an array
          console.log("Received snapshot:", snapshot);
          // setMessages(Array.isArray(snapshot) ? snapshot : []);
          // setMessages(snapshot);
           setMessages(snapshot)
        });

        client.publish({ destination: "/app/init", body: "" });
      },

      onStompError: (f) => console.error("STOMP error:", f.headers?.message, f.body),
      onWebSocketError: (e) => console.error("WS error:", e),
    });

    client.activate();
    clientRef.current = client;

    return () => {
      clientRef.current?.deactivate();
      clientRef.current = null;
    };
  }, [setMessages]);

  return null; // no UI here; table renders elsewhere
}


