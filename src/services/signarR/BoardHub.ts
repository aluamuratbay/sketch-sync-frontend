import { HttpTransportType, HubConnection, HubConnectionBuilder, HubConnectionState } from "@microsoft/signalr";

let connection: HubConnection | null = null;
const baseURL = process.env.REACT_APP_HUB_URL || "https://localhost:7010";
const token = localStorage.getItem("JwtToken") || "";

const waitForConnection = async (): Promise<void> => {
    while (
        connection &&
        connection.state &&
        connection.state !== HubConnectionState.Connected
    ) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
    }
}

export const BoardHub = {
    init: async () => {
        connection = new HubConnectionBuilder()
            .withUrl(`${baseURL}/hubs/board`, {
                skipNegotiation: true,
                transport: HttpTransportType.WebSockets,
                accessTokenFactory: () => token,
            })
            .withAutomaticReconnect()
            .build();

        connection.onclose(error => {
            console.warn("SignalR connection closed:", error);
        });

        await connection.start();
        console.log("SignalR connected");
        return connection;
    },
    joinBoard: async (boardId: string) => {
        if (!connection) {
            console.error("Connection not initialized");
            return;
        }
        await waitForConnection();
        await connection.invoke("JoinBoard", boardId);
    },
    leaveBoard: async (boardId: string) => {
        if (!connection) {
            console.error("Connection not initialized");
            return;
        }
        await waitForConnection();
        await connection.invoke("LeaveBoard", boardId);
    },
    sendShapeUpdate: async (boardId: string, state: string) => {
        if (!connection) {
            console.error("Connection not initialized");
            return;
        }
        await waitForConnection();
        console.log("sending: ", state)
        await connection.invoke("UpdateShape", boardId, state);
    },
    onShapeUpdate: (callback: (state: string) => void) => {
        if (!connection) {
            console.error("Connection not initialized");
            return;
        }
        connection.on("Receive", callback);
    }
};