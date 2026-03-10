import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    MessageBody,
    ConnectedSocket,
    OnGatewayConnection,
    OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
    namespace: '/webrtc',
})
export class WebrtcGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    private logger: Logger = new Logger(WebrtcGateway.name);

    handleConnection(client: Socket) {
        this.logger.log(`WebRTC Client Connected: ${client.id}`);
    }

    handleDisconnect(client: Socket) {
        this.logger.log(`WebRTC Client Disconnected: ${client.id}`);
    }

    @SubscribeMessage('join-room')
    handleJoinRoom(
        @ConnectedSocket() client: Socket,
        @MessageBody() payload: { roomId: string },
    ) {
        client.join(payload.roomId);
        this.logger.log(`Client ${client.id} joined WebRTC room: ${payload.roomId}`);
        client.to(payload.roomId).emit('user-connected', { userId: client.id });
    }

    @SubscribeMessage('offer')
    handleOffer(
        @ConnectedSocket() client: Socket,
        @MessageBody() payload: { target: string; caller: string; sdp: any },
    ) {
        this.server.to(payload.target).emit('offer', {
            caller: payload.caller,
            sdp: payload.sdp,
        });
    }

    @SubscribeMessage('answer')
    handleAnswer(
        @ConnectedSocket() client: Socket,
        @MessageBody() payload: { target: string; caller: string; sdp: any },
    ) {
        this.server.to(payload.caller).emit('answer', {
            caller: client.id,
            sdp: payload.sdp,
        });
    }

    @SubscribeMessage('ice-candidate')
    handleIceCandidate(
        @ConnectedSocket() client: Socket,
        @MessageBody() payload: { target: string; candidate: any },
    ) {
        this.server.to(payload.target).emit('ice-candidate', {
            candidate: payload.candidate,
            caller: client.id,
        });
    }
}
