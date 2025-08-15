import { CONSTANTS } from "@constants/constants";
import	MFastify  from "fastify";
import  process  from "node:process";
import { ConfigOauthServer, Routes, Fastify } from "@oauth-types/oauth";

export abstract class OauthServer {

	protected			fastify: Fastify;
	private				is_listen: boolean = false;
	protected abstract	routes: Routes[];

	constructor () {
	}

	public	ft_startServer(): void {
		this.ft_initServer();
		this.ft_registerPlugins();
		this.ft_registerRoutes();
		this.ft_listen();
	}

	private	ft_initServer() : void {
		this.fastify = MFastify({
			logger: true,
		});
	}

	private	ft_registerPlugins() : void {

	}

	protected	ft_registerRoutes() : void {
		if (this.routes !== undefined && this.routes.length > 0) {
			this.fastify.register(() => {
				this.routes.forEach((route: Routes) => {
					this.fastify.route(route);
				});
			});
		}
	}

	protected ft_listen(config?: ConfigOauthServer) {
		if (!config)
			config = {port: CONSTANTS.PORT, host: process.env.HOSTNAME ?? "localhost"};
		this.fastify.listen(config, (err: unknown) => {
			if (err) {
				this.fastify.log.error(err);
				process.exit(1);
			}
			this.is_listen = true;
		});
	}

	protected	ft_stopServer () : void {
		this.fastify.log.info("Closing Server");
		process.exit(0);
	}

	public	ft_isListen() : boolean {
		return (this.is_listen);
	}
}

