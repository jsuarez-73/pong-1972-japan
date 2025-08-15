type	IncomingMsg = {
	http: http.IncomingMessage,
	data: (Buffer | string | any)[]
};
type	ConfigRequest = {
	headers?: {[index: string]: any},
	data?: {[index: string]: any},
};
