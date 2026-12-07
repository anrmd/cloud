# TD3 - Conteneurisation

## Frontend

Dockerfile :

```dockerfile
FROM nginx:latest
COPY index.html /usr/share/nginx/html/
EXPOSE 80
```

```
docker build . -t mon-frontend
docker run -p 127.0.0.1:8080:80 mon-frontend
```

La page est dispo sur http://localhost:8080

**Point d'entrée / commande au démarrage ?**

Il n'y a pas de CMD ni d'ENTRYPOINT dans mon Dockerfile, donc ce sont ceux de l'image nginx (vu avec `docker inspect mon-frontend`) :

- ENTRYPOINT : `/docker-entrypoint.sh`
- CMD : `nginx -g "daemon off;"`

**Modification de index.html ?**

Si on relance juste le conteneur, la page ne change pas. Le fichier est copié dans l'image au moment du build, donc il faut refaire `docker build` puis `docker run`.

## Backend (toolbox)

Dockerfile :

```dockerfile
FROM debian:latest

RUN apt -y update && apt -y install bash
RUN apt -y install htop
RUN apt -y install vim
RUN apt -y install net-tools

ENV OWNER=Arthur

RUN useradd nonroot
USER nonroot

CMD sleep 3600
```

```
docker build . -t toolbox
docker run -d --name toolbox-ctn toolbox
docker exec -it toolbox-ctn /bin/bash
```

**Pourquoi pas de EXPOSE ?**

Le conteneur fait juste `sleep 3600`, aucun service n'écoute sur un port donc il n'y a rien à exposer.

**curl vers le frontend ?**

Sur Mac il n'y a pas d'interface docker0, j'ai utilisé `host.docker.internal` (192.168.65.254).

```
curl http://host.docker.internal:8080
```

Ça renvoie le html de ma page. Un conteneur peut joindre un autre conteneur en passant par le port de l'hôte.

**Gestion des droits**

Sans `USER`, `whoami` renvoie root et `apt install curl` marche.

Avec `USER nonroot` :

```
$ whoami
nonroot
$ apt install curl
Error: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
$ sudo apt install curl
bash: sudo: command not found
```

Par défaut un conteneur tourne en root, ce n'est pas sécurisé. En nonroot on ne peut plus installer de paquets, donc il faut tout installer dans le Dockerfile avant la ligne `USER`.

## Registre (Artifact Registry)

```
gcloud auth activate-service-account student@polytech-dijon.iam.gserviceaccount.com --key-file="./student.json"
gcloud config set project polytech-dijon
gcloud auth configure-docker europe-west1-docker.pkg.dev

docker build . -t europe-west1-docker.pkg.dev/polytech-dijon/polytech-dijon/frontend-2026:arthur-normand
docker push europe-west1-docker.pkg.dev/polytech-dijon/polytech-dijon/frontend-2026:arthur-normand
```

L'image `frontend-2026:arthur-normand` est bien sur le registre.

## Bonus

Pas fait.
