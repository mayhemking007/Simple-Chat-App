import { useEffect, useRef, useState } from "react"



function App() {
  const [messages, setMessages] = useState(["hi there", "hi"]);
  const wsRef = useRef();

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    ws.onmessage =(e) => {
      setMessages(mes => [...mes, e.data])
    };
    wsRef.current = ws;
    ws.onopen = () => {
      ws.send(JSON.stringify({
        type : "join",
        payload : {
          roomId : "red"
        }
      }))
    }
    return () => {
      ws.close();
    }
  }, [])
  return (
    <div className="bg-black h-screen">
      <div className="h-[85vh] flex flex-col">
      {
        messages.map((m) => <div className=" mb-15 relative top-12">
          <span className="bg-white text-black rounded-xl p-4 w-auto">
            {m}
          </span>
        </div>)
      }
      </div>
      <div className="flex justify-center items-center">
        <input id="message" type="text" placeholder="Type a message" className="bg-gray outline-none border text-white w-120 p-2 rounded-lg px-3 border-white border-3"/>
        <button onClick={() => {
          const mes = document.getElementById("message")?.value;
          wsRef.current!.send(JSON.stringify({
        type : "chat",
        payload : {
          message : mes,
          roomId : "red"
        }
      }))
        }} className="rounded-lg bg-white text-black ml-3 cursor-pointer w-20 px-4 py-2">Send</button>
      </div>
    </div>
  )
}

export default App
