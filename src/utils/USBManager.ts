export default class USBManager {
  private device: USBDevice | null = null;
  private interfaceNumber: number = 0; // 通常设备的接口号
  private endpointIn: number = 1; // 设备输入端点号 (读取用)
  private endpointOut: number = 1; // 设备输出端点号 (写入用)

  onConnected?: (device: USBDevice) => void;
  onDisconnected?: () => void;
  onDataReceived?: (data: Uint8Array) => void;

  constructor(options?: {
    interfaceNumber?: number;
    endpointIn?: number;
    endpointOut?: number;
  }) {
    if (options?.interfaceNumber)
      this.interfaceNumber = options.interfaceNumber;
    if (options?.endpointIn) this.endpointIn = options.endpointIn;
    if (options?.endpointOut) this.endpointOut = options.endpointOut;

    // 监听 USB 拔插事件
    navigator.usb.addEventListener("disconnect", this.handleDisconnect);
  }

  // 用户授权并连接设备
  async connect(filters: USBDeviceFilter[] = []): Promise<void> {
    try {
      const device = await navigator.usb.requestDevice({ filters });
      this.device = device;

      await device.open();
      if (device.configuration === null) {
        await device.selectConfiguration(1);
      }
      await device.claimInterface(this.interfaceNumber);

      this.onConnected?.(device);
    } catch (err) {
      console.error("USB connect error:", err);
      throw err;
    }
  }

  // 发送二进制数据
  async send(data: BufferSource): Promise<void> {
    if (!this.device) throw new Error("No USB device connected");
    await this.device.transferOut(this.endpointOut, data);
  }

  // 从设备读取数据
  async read(length: number = 64): Promise<Uint8Array> {
    if (!this.device) throw new Error("No USB device connected");
    const result = await this.device.transferIn(this.endpointIn, length);
    const data = new Uint8Array(result.data?.buffer as any);
    this.onDataReceived?.(data);
    return data;
  }

  // 主动停止连接
  async disconnect(): Promise<void> {
    if (this.device) {
      await this.device.close();
      this.device = null;
      this.onDisconnected?.();
    }
  }

  // 私有函数：设备断开时触发
  private handleDisconnect = (event: USBConnectionEvent) => {
    console.warn("USB device disconnected:", event.device);
    this.device = null;
    this.onDisconnected?.();
  };
}
