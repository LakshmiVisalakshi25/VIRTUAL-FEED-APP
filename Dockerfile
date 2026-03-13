FROM node:22

WORKDIR /app

COPY src/package*.json ./src/

RUN cd src && npm install --legacy-peer-deps

COPY . .

WORKDIR /app/src

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]