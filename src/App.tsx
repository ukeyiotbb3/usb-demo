import React, { useState, useEffect } from "react";
import USBManager from "@/utils/USBManager";

export default function App() {
  const [usbManager] = useState(() => new USBManager());
  const [status, setStatus] = useState("未连接");
  const [received, setReceived] = useState<Uint8Array | null>(null);

  useEffect(() => {
    usbManager.onConnected = (device) => {
      console.log("已连接");

      setStatus(`已连接到: ${device.productName}`);
    };

    usbManager.onDisconnected = () => {
      console.log("已断开");
      setStatus("设备已断开");
    };

    usbManager.onDataReceived = (data) => {
      setReceived(data);
    };

    return () => {
      usbManager.disconnect();
    };
  }, [usbManager]);

  const handleConnect = async () => {
    try {
      await usbManager.connect(); // 例如 Arduino
    } catch (err) {
      console.error(err);
    }
  };

  const handleSend = async () => {
    const payload = new Uint8Array([0xa1, 0x01, 0x00]);
    await usbManager.send(payload);
    console.log("发送成功");
  };

  const handleRead = async () => {
    const data = await usbManager.read(64);
    console.log("接收到:", data);
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>React + WebUSB 通信示例</h2>
      <div>当前状态：{status}</div>

      <button onClick={handleConnect}>连接设备</button>
      <button onClick={handleSend}>发送数据</button>
      <button onClick={handleRead}>读取数据</button>

      {received && (
        <div>
          接收到数据：
          {Array.from(received)
            .map((b) => b.toString(16).padStart(2, "0"))
            .join(" ")}
        </div>
      )}
    </div>
  );
}
