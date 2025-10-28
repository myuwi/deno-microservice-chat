# Deno Microservices Exercise

Originally done as a university course exercise.

## Architecture

![Architecture](arch.png)

## Usage

### Via Minikube

```sh
# Install and set up Docker and Minikube using Docker driver
# ...

# Build docker images
./build-images.sh

# Load Docker env in Minikube
eval $(minikube -p minikube docker-env)

# Start Minikube
minikube start

# Apply the deployment
minikube kubectl -- apply -f deployment.yml

# Enable Ingress
minikube addons enable ingress

# Get IP and add it to /etc/hosts (e.g., `<minikube-ip> chat.local`)
minikube ip
```

Now you should be able to access the chat application at: `http://chat.local`.

### Via Docker Compose

Alternatively you may run the application via Docker Compose:

```sh
# Install and set up Docker
# ...

# Build docker images
./build-images.sh

# Run docker containers
docker compose up
```

You should then be able to access the chat application at: `http://localhost`.
