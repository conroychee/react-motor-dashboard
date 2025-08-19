// src/components/WebSocketClient.js
import { useEffect,  useContext, useRef } from 'react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import { MotorNotificationStateContext } from '../pages/Home'; // Adjust the import path as necessary


export default function WebSocketClient() {
  const { setMessages } = useContext(MotorNotificationStateContext);
  const clientRef = useRef(null);

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS("http://localhost:8082/ws"),
      reconnectDelay: 3000, // auto reconnect every 3 secs after connection drop

      onConnect: () => {
        // live updates 
        client.subscribe("/topic/notifications", (frame) => {
          console.log("Received live message:", frame.body);
          const item = JSON.parse(frame.body);
           setMessages(item)//         
        });

        // initial snapshot
        client.subscribe("/client/queue/init", (frame) => {
          const snapshot = JSON.parse(frame.body); 
          console.log("Received snapshot:", snapshot);

           setMessages(snapshot)
        });
        //Once user accesses to the page, it requests the motor notification data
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


