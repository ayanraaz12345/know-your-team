# ◈ Know Your Team

> A full-stack team directory app — built with React + Node.js, containerised with Docker, shipped via GitHub Actions CI/CD, and deployed to Kubernetes through ArgoCD GitOps.

---

## 📐 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     GitHub Repos                        │
│                                                         │
│  ┌─────────────────────┐   ┌──────────────────────┐    │
│  │  know-your-team     │   │  know-your-team-      │    │
│  │  (app source code)  │──▶│  manifests (GitOps)  │    │
│  └────────┬────────────┘   └──────────┬───────────┘    │
│           │ push                       │ watch          │
│           ▼                            ▼                │
│  ┌─────────────────┐       ┌───────────────────────┐   │
│  │ GitHub Actions  │       │       ArgoCD           │   │
│  │  CI/CD Pipeline │       │  (GitOps controller)  │   │
│  │                 │       └───────────┬───────────┘   │
│  │ 1. Test         │                   │ sync          │
│  │ 2. Build images │                   ▼               │
│  │ 3. Push to GHCR │       ┌───────────────────────┐   │
│  │ 4. Update tags  │       │   Kubernetes Cluster  │   │
│  └─────────────────┘       │                       │   │
│                             │  [Ingress + LB]       │   │
│                             │      │                │   │
│                             │  [Frontend Pod x2]    │   │
│                             │      │                │   │
│                             │  [Backend Pod x2]     │   │
│                             │      │                │   │
│                             │  [HPA: auto-scale]    │   │
│                             └───────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## 🗂 Repository Structure

```
know-your-team/                    ← App source repo
├── frontend/
│   ├── src/
│   │   ├── App.jsx                ← Root component
│   │   ├── App.css                ← Global styles
│   │   └── components/
│   │       ├── TeamCard.jsx
│   │       ├── StatsBar.jsx
│   │       ├── FilterBar.jsx
│   │       └── MemberModal.jsx
│   ├── Dockerfile                 ← Multi-stage nginx build
│   ├── nginx.conf
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── src/index.js               ← Express API
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml             ← Local dev (docker compose up)
└── .github/
    └── workflows/
        └── ci-cd.yml              ← GitHub Actions pipeline

know-your-team-manifests/          ← Separate GitOps repo
└── k8s/
    ├── namespace.yml
    ├── config.yml                 ← ConfigMaps
    ├── secret.yml                 ← Secrets (sealed)
    ├── deployment.yml             ← Backend + Frontend Deployments
    ├── service.yml                ← ClusterIP + LoadBalancer Services
    ├── autoscaling.yml            ← HPA + PodDisruptionBudget
    ├── ingress.yml                ← Nginx Ingress + cert-manager TLS
    └── customized.yml             ← NetworkPolicy, ResourceQuota, RBAC
argocd-application.yml             ← ArgoCD Application + AppProject
```

---

## 🚀 Quick Start (Local)

### Prerequisites
- Docker + Docker Compose

### Run locally

```bash
# Clone the repo
git clone https://github.com/YOUR_ORG/know-your-team.git
cd know-your-team

# Start everything with Docker Compose
docker compose up --build

# App runs at:
#   Frontend → http://localhost:3000
#   Backend  → http://localhost:5000
#   API docs → http://localhost:5000/api/team
```

---

## ⚙️ GitHub Actions CI/CD Pipeline

The pipeline lives in `.github/workflows/ci-cd.yml` and has 5 jobs:

| Job | Trigger | Action |
|-----|---------|--------|
| `test` | Every push / PR | Lint, test, build check |
| `build-backend` | After test passes | Build & push backend image to GHCR |
| `build-frontend` | After test passes | Build & push frontend image to GHCR |
| `update-manifests` | Push to `main` only | Update image tags in manifests repo |
| `notify` | Always | Post build summary to GitHub |

### Required GitHub Secrets

| Secret | Description |
|--------|-------------|
| `GITHUB_TOKEN` | Auto-provided — used to push to GHCR |
| `MANIFESTS_REPO_TOKEN` | PAT with `repo` scope for manifests repo |

---

## ☸️ Kubernetes Deployment

### Two-repo GitOps setup

**Repo 1 — App code** (`know-your-team`): source code + GitHub Actions  
**Repo 2 — Manifests** (`know-your-team-manifests`): K8s YAML files only

### Step 1 — Install prerequisites

```bash
# 1. nginx ingress controller
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm install ingress-nginx ingress-nginx/ingress-nginx -n ingress-nginx --create-namespace

# 2. cert-manager (TLS)
helm repo add jetstack https://charts.jetstack.io
helm install cert-manager jetstack/cert-manager -n cert-manager --create-namespace \
  --set installCRDs=true

# 3. ArgoCD
helm repo add argo https://argoproj.github.io/argo-helm
helm install argocd argo/argo-cd -n argocd --create-namespace

# 4. metrics-server (for HPA)
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
```

### Step 2 — Configure secrets

```bash
# Registry pull secret (replace placeholders)
kubectl create secret docker-registry ghcr-pull-secret \
  --docker-server=ghcr.io \
  --docker-username=YOUR_GITHUB_USERNAME \
  --docker-password=YOUR_GITHUB_PAT \
  --namespace=know-your-team

# Seal secrets with kubeseal (optional but recommended)
kubeseal --format yaml < k8s/secret.yml > k8s/secret.sealed.yml
```

### Step 3 — Deploy via ArgoCD

```bash
# Register your manifests repo with ArgoCD
argocd repo add https://github.com/YOUR_ORG/know-your-team-manifests \
  --username YOUR_USERNAME --password YOUR_PAT

# Deploy the ArgoCD Application
kubectl apply -f argocd-application.yml -n argocd

# Watch sync status
argocd app get know-your-team
argocd app sync know-your-team
```

### Step 4 — Update your domain

Replace `knowyourteam.yourdomain.com` in `k8s/ingress.yml` with your real domain.
Point your domain's DNS A record to the LoadBalancer's external IP:

```bash
kubectl get svc -n ingress-nginx
# Copy EXTERNAL-IP and set as DNS A record
```

---

## 📡 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/team` | All team members (supports `?search=`, `?department=`, `?status=`) |
| GET | `/api/team/:id` | Single member |
| GET | `/api/departments` | Departments + counts |
| GET | `/api/stats` | Team stats |

---

## 📈 Autoscaling

| Service | Min | Max | CPU Trigger | Memory Trigger |
|---------|-----|-----|-------------|----------------|
| Backend | 2 | 10 | 60% | 70% |
| Frontend | 2 | 8 | 65% | 75% |

Scale-up is fast (30s window), scale-down is conservative (5min window) to avoid flapping.

---

## 🔐 Security

- Non-root containers
- Read-only root filesystem
- All capabilities dropped
- NetworkPolicy: default-deny, allow only required paths
- ResourceQuota: prevents resource exhaustion
- Secrets managed via Sealed Secrets or External Secrets Operator
- TLS everywhere via cert-manager + Let's Encrypt

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, CSS3 |
| Backend | Node.js, Express |
| Container | Docker, nginx |
| CI/CD | GitHub Actions |
| Registry | GitHub Container Registry (GHCR) |
| Orchestration | Kubernetes |
| GitOps | ArgoCD |
| Ingress | nginx-ingress-controller |
| TLS | cert-manager + Let's Encrypt |
| Autoscaling | HorizontalPodAutoscaler (HPA) |
