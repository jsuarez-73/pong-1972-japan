#------------------------------------------------------------------------------#
#   ART                                                                        #
#------------------------------------------------------------------------------#

define ART
$(HGRE)
	|¯¯|¯¯¯¯|¯|¯¯\\
	|$(RST)^$(HGRE) |____|_|  |
	|            |
	|  ________  |
	| |$(RST)sfx$(HGRE)     | |
	| |        | |
	|_|________|_|
$(RST)

endef
export ART
include services/services.env

#------------------------------------------------------------------------------#
#   INGREDIENTS                                                                #
#------------------------------------------------------------------------------#

#------------------------------------------------------------------------------#
#   UTENSILS                                                                   #
#------------------------------------------------------------------------------#

#------------------------------------------------------------------------------#
#   RECIPES                                                                    #
#------------------------------------------------------------------------------#

all:
	for library in $(subst ",,$(LIBRARYS)); do\
		npm --prefix ./lib/$$library install ./lib/$$library;\
	done
	#This validation allow to populate the shared directory with the private/public
	#keys to be used by the services in client registration.
	$(if $(shell ls shared/* 2>/dev/null),\
		@echo -e "$(HYEL)Shared directory already populated $(RST)",\
		$(if $(shell ls shared 2>/dev/null),,$(shell mkdir shared))\
		$(shell openssl genrsa -out shared/segfaultx_service.priv)\
		$(shell openssl rsa -pubout -out shared/segfaultx_service.pub\
			-in shared/segfaultx_service.priv)\
		$(shell openssl x509 -new -subj "/CN=segfaultx/" -key "shared/segfaultx_service.priv" -out "shared/segfaultx_service.cert.pem")\
		@echo -e "$(HGRE)Shared directory populated $(RST)"\
	)
	docker compose --env-file services/services.env -f ./compose.yaml -f ./compose.override.yaml up --build -d
	@echo -e "$(HRED)\nProviding low-level memory access...$(RST)" && sleep 1
	@echo -e "$$ART"

down:
	docker compose --env-file services/services.env -f ./compose.yaml -f ./compose.override.yaml down

clean:
	for library in $(subst ",,$(LIBRARYS)); do\
		rm -rf lib/$$library/{dist,node_modules};\
	done
	docker stop $$(docker ps -qa); \
	docker rm $$(docker ps -qa); \
	docker rmi -f $$(docker images -qa)
	docker volume rm $$(docker volume ls -q); \
	docker network rm $$(docker network ls -q) 2>/dev/null; \
	docker system prune --all --volumes -f;

fclean: clean
	rm -rf shared

#------------------------------------------------------------------------------#
#   SPEC                                                                       #
#------------------------------------------------------------------------------#

.PHONY:	all clean fclean re down

#------------------------------------------------------------------------------#
#   COLORS                                                                     #
#------------------------------------------------------------------------------#

RST:=	\033[0m
RED:=	\033[31m
GRE:=	\033[32m
BLU:=	\033[34m
CYA:=	\033[36m

HRED:=	\033[91m
HGRE:=	\033[92m
HYEL:=	\033[93m
HBLU:=	\033[94m
HMAG:=	\033[95m
HCYA:=	\033[96m
HWHI:=	\033[97m

#********************************************************************* END ****#
