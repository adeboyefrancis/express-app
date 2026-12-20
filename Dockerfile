FROM node:25

COPY . .

RUN npm install

CMD node index.js