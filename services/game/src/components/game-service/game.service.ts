import { GameServer } from "@components/server/server.component";
import { Game } from "@components/game-component/game.component";
import { WebSocket } from "@fastify/websocket";
import { SERVICES } from "@core/constants/constants";

export class GameService extends GameServer {
	private	static game_service: GameService | null = null;
	private	gameLog: Map<number,Game> = new Map();
	private	routes: Routes = {
		method: "GET",
		url: SERVICES.game,
		handler: (req: any, rep: any) => this.ft_gameHandler(req, rep),
		wsHandler: (socket: WebSocket, req: SocketRequest) => this.ft_wsHandler(socket, req) 
	}

	constructor () {
		super();
		if (GameService.game_service)
			return (this);
		GameService.game_service = this;
		this.ft_startServer(this.routes);
	}

	private	ft_gameHandler(req: any, rep: any) : void {
		void req, rep;
	}

	private ft_wsHandler(socket: WebSocket, req: SocketRequest) : void {
		const	gameLog = this.gameLog.get(Number(req.params.id));
		if (!gameLog) {
			const	game = new Game(socket, req);
			game.ft_setDisposal(() => {
				this.gameLog.delete(Number(req.params.id));
			});
			this.gameLog.set(Number(req.params.id), game);
			return ;
		}
		gameLog.ft_incommingSocket(socket);
	}
}
