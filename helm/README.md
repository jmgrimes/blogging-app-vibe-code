# Helm Deployment

## Prerequisites

- Kubernetes cluster
- Helm 3.x installed
- Docker images built and available

## Build Docker Images

```bash
# Build backend image
docker build -t blog-backend:latest ./backend

# Build frontend image
docker build -t blog-frontend:latest ./frontend
```

## Deploy to Kubernetes

```bash
# Install the chart
helm install blog-app ./helm/blog-app

# Upgrade the chart
helm upgrade blog-app ./helm/blog-app

# Uninstall the chart
helm uninstall blog-app
```

## Access the Application

```bash
# Get service URL
kubectl get services frontend
```

The frontend will be accessible via the LoadBalancer external IP on port 80.
