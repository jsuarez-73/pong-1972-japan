export const	CONSTANTS = {
	PORT:  parseInt(process.env.OAUTH_PORT ?? "3001"),
	PORT_OAUTH_WEB: parseInt(process.env.OAUTH_PORT_WEB ?? "4200"),
	HOSTNAME: process.env.HOSTNAME ?? "localhost",
	VERSION_API: "/v1",
	SHARED_FOLDER: process.env.SHARED_FOLDER ?? "../../../../shared",
	SCHEMA_REGISTER: {
		body: {
			type: "object",
			properties: {
				client_type: {type: "string", pattern: "(^confidential$|^public$)"},
				redirection_uri: {type: "string"},
				public_key: {
					type: "object",
					properties: {
						kty: {type: "string", pattern: "^RSA$"},
						n: {type: "string"},
						e: {type: "string"}
					},
					required: ["kty", "n", "e"]
				}
			},
			required: ["client_type", "redirection_uri", "public_key"]
		}
	},
	SCHEMA_AUTH: {
		query: {
			type: "object",
			properties: {
				client_id: {type: "string"},
				response_type: {type: "string", pattern: "^code$"},
				state: {type: "string", minLength: 1/*42*/}
			},
			required: ["client_id", "response_type", "state"]
		}
	}
};

export const	SERVICES = {
	register: `${CONSTANTS.VERSION_API}/register`,
	auth:  `${CONSTANTS.VERSION_API}/auth`,
	token: `${CONSTANTS.VERSION_API}/token`,
//	form: `/*`,
};
