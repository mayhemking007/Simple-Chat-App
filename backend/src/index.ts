import  { WebSocket, WebSocketServer } from "ws";

const rooms = new Map<string, Set<WebSocket>>();
const wss = new WebSocketServer({port : 8080});
let userCount = 0

wss.on("connection", (socket) => {
    
    userCount++;
    console.log("connected");
    socket.on("message", (message) => {
        const parseMessage = JSON.parse(message as unknown as string);
        
        if(parseMessage.type === "join"){
            const currRoomId : string = parseMessage.payload.roomId;
            if(!rooms.has(currRoomId)){
                rooms.set(currRoomId, new Set());
            }
            rooms.get(currRoomId)!.add(socket);
        }
        else if(parseMessage.type === "chat"){
            const mes = parseMessage.payload.message;
            const currRoomId : string = parseMessage.payload.roomId;
            const roomSockets = rooms.get(currRoomId);
            if(!roomSockets) return;

            for(const sock of roomSockets){
                sock.send(mes);
            }
        }
    })
});
