FROM alpine:latest

RUN apk add py3-flask
RUN apk add py3-flask-cors

COPY server.py /app/
EXPOSE 5000


CMD flask --app /app/server.py run --host 0.0.0.0
