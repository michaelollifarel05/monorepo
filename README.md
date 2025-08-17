## Overview
This repo contains two backend services:
- **Go Service** (`go-service`): Simple HTTP server in Go
- **Node.js Service** (`node-service`): Simple HTTP server in Node.js/Express

Both services are containerized and ready for Kubernetes deployment.

---

## Approach
- **Sample Apps:** HTTP servers for demonstration.
- **CI/CD:** Bitbucket Pipelines.
- **Kubernetes:** Manifests for deployment and service for each app.

### In this approach dockerize the apps into docker, tagging it with commit hash, then upload it toregistry. Then for the k8s manifest, im using sed to replace image tag with commit hash before applying it.


---

## CI/CD Pipeline Workflow

- On every push, the pipeline runs three main steps:
  1. **Build and Push Go Service:**  
    - Builds the Go service Docker image.
    - Tags the image with the current commit hash (`$BITBUCKET_COMMIT`).
    - Pushes the image to DockerHub.
  2. **Build and Push Node.js Service:**  
    - Builds the Node.js service Docker image.
    - Tags the image with the current commit hash (`$BITBUCKET_COMMIT`.
    - Pushes the image to DockerHub.
  3. **Deploy to Kubernetes:**  
    - Uses `sed` to update the image tags in the Kubernetes deployment manifests to match the current commit hash.
    - Applies the updated manifests to the Kubernetes cluster using `kubectl apply`.

## How to Run/Test

### 1. Build 
#### Go and Node Service

You can build the Dockerfile using 
```
docker build -t some-registry/node-service:sometags ./node-service
docker build -t some-registry/go-service:sometags ./go-service
```

### 2. Push Images

You can push the images to DockerHub or anothe reegistry
```
docker push some-registry/node-service:sometags
docker push some-registry/go-service:sometags
```


### 3. Deploy to Kubernetes
- Ensure you have a Kubernetes cluster running.
- Update the Kubernetes manifests with the correct image tags.
- Use `kubectl` to apply the manifests:
```
kubectl apply -f node-service/k8s/
kubectl apply -f go-service/k8s/
```

### 4. Access
Once you applied the k8s manifest, you can try to port-forward the service to access locally
```
k port-forward svc/node-service 8081:80
k port-forward svc/go-service 8080:80
```
Then you can access the services via:
localhost:8081 or localhost:8080


---

## Monitoring/Logging
- **Monitoring:**
There are some stack you can try in monitoring the metrics one of those is using Mimir
Mimir will store the metrics on object storage, which provide cheaper cost compare to tools that storage on block storage such as victoria metrics

- **Logging**
You can use grafana Loki to manage k8s logging, same like mimir, this tools also store logs in block storage

For collecting metrics and logging, you can use grafana alloy. Alloy can collect both metrics and logs from kubernetes, pulling metrics from another collectors such as prometheus or node exporter

Those metrcis and logs, you can visualize in grafana. This approach will require less operation since object storage in cloud provider is operation-less compare to block storage

