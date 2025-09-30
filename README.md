# SERVICES

The package.json for each service provide a debug run command. Allowing to run
the service with the environment variables defined in services-debug.env. The
DEBUG environment variables is compulsory to set properly the redirection port
in the HTTP Gateway service so http request can be redirect them back to HTTPS
Gateway service

When launching on docker the DEBUG flag can't be set because all the hostnames
for each service will default in "0.0.0.0" thus any redirection can't reach the
others services.

[OAUTH]:
The client type is relevant to show the access_form or the login page when a
client try to authenticate; the first one is for public client and the other
one is intended to confindetial ones.

