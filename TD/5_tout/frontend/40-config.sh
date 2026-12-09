#!/bin/sh
envsubst '${API_URL}' < /config.js.template > /usr/share/nginx/html/config.js