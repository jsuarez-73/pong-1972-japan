import { OauthServer } from "@services/server";
import { JwtSignature } from "@segfaultx/jwt";
import { CONSTANTS, SERVICES } from "@core/constants/constants";
import { OauthDao } from "@core/dao/oauth_dao";
import { AuthInstance, ClientRegistrationRequest, Routes } from "@oauth-types/oauth";
import { createHash } from "node:crypto";
import fs from "node:fs";

export class OauthService extends OauthServer {
	private	static game_service: OauthService | null = null;
	private			id_sessions: Map<string, AuthInstance> = new Map();
	private			oauth_db: OauthDao = new OauthDao();
	protected		routes: Routes[] = [
		{
			method: "GET",
			url: SERVICES.auth,
			handler: (req: any, rep: any) => this.ft_authHandler(req, rep),
			schema: CONSTANTS.SCHEMA_AUTH
		},
		{
			/*[PENDING][PINNED]: Define the schemas for the other endpoints,
				* Thus by this way it's not needed an validation for JSON
				* requests.*/
			method: "POST",
			url: SERVICES.register,
			handler: (req: any, rep: any) => this.ft_registerClientHandler(req, rep),
			schema: CONSTANTS.SCHEMA_REGISTER
		},
		{
			method: "POST",
			url: SERVICES.token,
			handler: (req: any, rep: any) => this.ft_tokenHandler(req, rep)
		},
		{
			method: "GET",
			url: SERVICES.form,
			handler: (req: any, rep: any) => this.ft_formHandler(req, rep)
		}
	];

	constructor () {
		super();
		if (OauthService.game_service)
			return (this);
		OauthService.game_service = this;
		this.ft_startServer();
	}

	/*[PENDING][PINNED]: This way works good, then we can create with angular the login
	* page and share it with this function when it's asked it for.*/
	private	ft_formHandler(req: any, rep: any): void {
		const	root = "angular_client_test/dist/client-angular/browser/";
		if (req.url === "/") {
			const	index_html = fs.readFileSync(`${root}index.html`);
			rep.type("text/html");
			return (rep.send(index_html));
		}
		else if (/\/.*\.css$/.test(req.url)) {
			const	match_file = /\/.*\.css$/.exec(req.url);
			if (match_file != null && match_file.length === 1) {
				const	style_css = fs.readFileSync(`${root}/${match_file[0]}`);
				rep.type("text/css");
				return (rep.send(style_css));
			}
		}
		else if (/\/.*\.js/.test(req.url)) {
			const	match_file = /\/.*\.js$/.exec(req.url);
			if (match_file != null && match_file.length === 1) {
				const	file_js = fs.readFileSync(`${root}/${match_file[0]}`);
				rep.type("text/javascript");
				return (rep.send(file_js));
			}
		}
		return (rep.code(404), rep.send("Not found"));
	}

	/*[NOTE][DEBUG]:
		* http://localhost:3001/v1/auth?client_id=vJ643XuFn4uXEP4ROqHfu8RcgdWxbap4nvoB_AEQ4Hw&response_type=code&state=aklsdajksdl*/
	private	ft_authHandler(req: any, rep: any): void {
		/*[NOTE]We take every param from the url.*/
			/*The url query component MAYYY !! It's important because could be
		* url unencoded or encoded then musth handle both cases.
			* Fastify already handle both cases if the url is urlencoded or not,
		* will becomes it in utf-8*/
		/*[NOTE]: We'll take the redirect_uri from the DB, if the client send 
		* the redirect_uri param we'll ignore it.*/
		if (! this.oauth_db.ft_isClientRegistered(req.query.client_id))
			return (rep.code(404), rep.send("Client not registered"));
		/*[PENDING]: Send the form pointing to the authenticate endpoint and passing in
		* the state as idenitfier from the request. Must be an HTML, if came from CLI,
		* must send the Authorization header to authenticate it through it.*/
		rep.redirect("/");
	}

	private	ft_validateRegisterPayload(record: ClientRegistrationRequest, rep: any): boolean {
		/*[PENDING]: Set the validation from string patterns in the schema,
		* set the redirection_uri to hold a proper url without a #, because this
		* validation don't take that in count.*/
		const	client_type = record.client_type.toLowerCase();
		if (client_type != "confidential" && client_type != "public") {
			rep.code(400);
			rep.send("Client_type not valid, must be confidential | public")
			return (false);
		}
		else if (record.redirection_uri.includes("#")) {
			rep.code(400);
			rep.send("redirection_uri not valid, must not include fragment component");
			return (false);
		}
		else if (record.public_key.kty != "RSA") {
			rep.code(400);
			rep.send("public_key not valid, must be RSA type");
			return (false);
		}
		return (true);
	}

	/*[PENDING][PINNED][URGENT]: Test implementation.
		* Implement authorization endpoint.*/
	private	ft_registerClientHandler(req: any, rep: any): void {
		const {client_type, redirection_uri, public_key}: ClientRegistrationRequest = req.body;
		if (! this.ft_validateRegisterPayload(req.body, rep))
			return ;
		const	hash = createHash("sha256");
		hash.update(`${client_type}:${redirection_uri}:${public_key}`);
		const	client_id = hash.digest("base64url");
		let		is_registered = false;
		if (! this.oauth_db.ft_isClientRegistered(client_id))
			is_registered = this.oauth_db.ft_clientRegistration({
				client_id: client_id,
				client_type: client_type,
				redirection_uri: redirection_uri,
				public_key: public_key
			});
		else {
			rep.code(403);
			rep.send({status_message: "Client already registered"})
		}
		if (is_registered)
			rep.send({client_id: client_id});
		else
			rep.send({status_message: "Failed to save the client in database."});
	}

	private	ft_tokenHandler(req: any, rep: any): void {
		void req, rep;
		rep.send({token: "OK"});
	}
}
