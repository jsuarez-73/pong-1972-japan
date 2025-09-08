import { JwtHeaderRsaPublicKey, JwtRsaPublicKey } from "@segfaultx/jwt";
import Module from "node:module";

export type	ConfigOauthServer = {port: number, host?: string, [key: string]: boolean | number | string | undefined};
export type	Routes = { method: string, url: string, handler?: Function, [key: string]: unknown};
export type Fastify = any;

export interface	ClientRegistrationRequest {
	client_type: string,
	redirection_uri: string,
	public_key: JwtHeaderRsaPublicKey
}

/**
	* @param {client_type} client_type - The client type must be confidential or public.
	* @param {redirection_uri} redirection_uri - The uri to be the user agent redirected to client endpoint. must be base64url encoded.
	* @param {public_key} public_key - The client's public key in Jwk structure.
*/
export interface	ClientRegistrationDB extends ClientRegistrationRequest {
	client_id: string,
};

export interface	AuthInstance {
	client_id: string,
	response_type: string,
	state: string
}

export interface	OauthPlugin {
	module: any, payload: {[index: string]: any}
}
