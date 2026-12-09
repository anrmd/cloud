FROM nginx:latest

COPY index.html app.js /usr/share/nginx/html/
COPY config.js.template /config.js.template
COPY --chmod=755 40-config.sh /docker-entrypoint.d/40-config.sh

EXPOSE 80