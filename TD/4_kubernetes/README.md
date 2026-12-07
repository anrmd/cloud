# TD4 - Kubernetes

Fichiers : `pod.yaml` et `replicaset.yaml`

## Connexion au cluster

- kubectl v1.36.1
- fichier de config du prof dans `~/.kube/config`

```
kubectl create namespace arthur
kubectl config set-context --current --namespace=arthur
```

## Pod

```
$ kubectl apply -f pod.yaml
$ kubectl get pod
NAME   READY   STATUS    RESTARTS   AGE
td4    1/1     Running   0          82s
```

```
kubectl port-forward td4 8080:8080
```

Avec `80:8080` ça ne marche pas (permission denied, les ports < 1024 demandent root).

**Schéma**

```
Navigateur -> localhost:8080 -> kubectl port-forward -> pod td4 -> conteneur kuard (port 8080)
```

## ReplicaSet

**Que se passe-t-il quand on supprime le pod ?**

```
$ kubectl delete pod repli-td4-xjbqr
$ kubectl get pod
NAME              READY   STATUS    RESTARTS   AGE
repli-td4-h74sm   1/1     Running   0          3s
```

Un nouveau pod est recréé direct avec un autre nom. Le ReplicaSet garde toujours le nombre de pods demandé.

## Service

```
$ kubectl expose replicaset repli-td4
$ kubectl get svc
NAME        TYPE        CLUSTER-IP   PORT(S)
repli-td4   ClusterIP   10.2.4.214   8080/TCP

$ kubectl scale replicaset repli-td4 --replicas 3
$ kubectl port-forward svc/repli-td4 8080:8080
```

**Schéma**

```
Navigateur -> localhost:8080 -> kubectl port-forward -> service repli-td4 (10.2.4.214)
                                                           -> pod repli-td4-zr6wb
                                                           -> pod repli-td4-jckcc
                                                           -> pod repli-td4-rhxqg
```

Le service a une IP fixe, les pods derrière peuvent changer d'IP. Avec le port-forward je tombais toujours sur le même pod (zr6wb).

## Liveness probe

**Que se passe-t-il ?**

Quand on clique sur Fail dans kuard, la probe renvoie une erreur. Après 3 échecs (environ 30s) Kubernetes redémarre le conteneur, RESTARTS passe à 1. Le pod garde le même nom mais kuard repart de zéro.

## Requests & Limits

**QoS ?**

```
$ kubectl describe pod td4
QoS Class:   Guaranteed
```

C'est Guaranteed parce que requests = limits. On peut aussi le voir avec `kubectl get pod td4 -o jsonpath='{.status.qosClass}'`.

**Dépassement de la mémoire ?**

kuard plante puis redémarre :

```
Last State:     Terminated
  Reason:       OOMKilled
  Exit Code:    137
Restart Count:  1
```

Le conteneur dépasse 128Mi, il est tué (OOMKilled) et Kubernetes le relance.

## Bonus

Pas fait.
