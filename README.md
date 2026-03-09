# Phase 3: Kubernetes Infrastructure Automation (cdk8s)

This project documents the evolution of a cloud-native infrastructure project, moving from manual container management to a fully automated, secure **Infrastructure as Code (IaC)** pipeline using TypeScript and **cdk8s**.

##  Project Journey

### Phase 1: Foundational Infrastructure
* Established a local development environment on a Windows-based node .
* Configured **Node.js v24** and **NPM** for package management.
* Explored containerization basics using Alpine Linux images.

### Phase 2: Configuration Management
* Transitioned from CLI commands to formal Kubernetes manifests.
* Managed local file structures to ensure configuration persistence.
* Validated resource limits and internal port mapping (8080).

### Phase 3: Advanced Automation & Security (Current)
* **Security-by-Default**: Programmatically enforced `ensureNonRoot: true` within the TypeScript logic.
* **Automated Health Checks**: Integrated a `TaskBuilder` to verify application status post-deployment.
* **Projen Optimization**: Resolved environment-specific dependency conflicts (Yarn vs. NPM) by forcing the project to use the NPM manager.

---

##  Tech Stack
* **Language**: TypeScript
* **Framework**: cdk8s (v2.68.0)
* **Libraries**: `cdk8s-plus-26`, `cdk8s-pipelines`
* **Package Manager**: NPM

---

##  Build & Synthesis
To generate the high-security Kubernetes manifests, run:
```cmd
npx ts-node --project tsconfig.dev.json --transpile-only src/main.ts
