FROM node:22-alpine

RUN apk add --no-cache git vim
ARG SHARED_FOLDER

WORKDIR /app
COPY web .
ENV	SHARED_FOLDER=${SHARED_FOLDER}
RUN npm install
RUN npx ng analytics off
#RUN npx ng build --configuration=production

#CMD ["ng", "serve", "--host", "segfaultx.com", "--port", "4200"]
#CMD ["ng", "serve", "--host", "0.0.0.0", "--port", "4200"]
#CMD ["npm", "run", "serve:ssr:web"] #executes node server in port 4000

CMD ["sleep", "infinity"]
