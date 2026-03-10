import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    OnGatewayConnection,
    OnGatewayDisconnect,
    ConnectedSocket,
    MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger, UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
    namespace: '/realtime',
})
export class WebsocketsGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    private logger: Logger = new Logger(WebsocketsGateway.name);

    constructor(private readonly jwtService: JwtService) { }

    async handleConnection(client: Socket, ...args: any[]) {
        try {
            const token = client.handshake.auth.token || client.handshake.headers['authorization']?.split(' ')[1];
            if (!token) throw new Error('Unauthorized');

            const payload = this.jwtService.verify(token);
            client.data.user = payload;
            this.logger.log(`Client Connected: ${client.id} - User: ${payload.email}`);
        } catch (error) {
            this.logger.error(`Connection failed: ${error.message}`);
            client.disconnect();
        }
    }

    handleDisconnect(client: Socket) {
        this.logger.log(`Client Disconnected: ${client.id}`);
    }

    @SubscribeMessage('joinRoom')
    handleJoinRoom(
        @ConnectedSocket() client: Socket,
        @MessageBody() payload: { room: string },
    ) {
        client.join(payload.room);
        this.logger.log(`Client ${client.id} joined room: ${payload.room}`);
        this.server.to(payload.room).emit('message', {
            sender: 'System',
            message: `User joined ${payload.room}`,
        });
    }

    @SubscribeMessage('sendMessage')
    handleMessage(
        @ConnectedSocket() client: Socket,
        @MessageBody() payload: { room: string; message: string },
    ) {
        this.server.to(payload.room).emit('newMessage', {
            sender: client.data.user?.email,
            message: payload.message,
            timestamp: new Date().toISOString(),
        });
    }
}
