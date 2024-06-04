FROM node:latest as gescolar
WORKDIR /app
COPY package.json /app 
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
VOLUME /var/cache/nginx
COPY --from=gescolar /app/dist/angular-responsive-sidebar /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

# docker build -t gescolar .
# docker run -d -p 8082:80 gescolar
