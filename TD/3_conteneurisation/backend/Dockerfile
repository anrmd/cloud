FROM debian:latest

RUN apt -y update && apt -y install bash
RUN apt -y install htop
RUN apt -y install vim

RUN apt -y install net-tools

ENV OWNER=Arthur

RUN useradd nonroot
USER nonroot


CMD sleep 3600