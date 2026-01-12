pipeline {
  agent any

  stages {
    stage('Clone Repo') {
      steps {
        git 'https://github.com/dhanrajpimple/devops_minikube_backend.git'
      }
    }

    stage('Build Docker Image') {
      steps {
        sh 'docker build -t backend:latest .'
      }
    }

    stage('Deploy to Kubernetes') {
      steps {
        sh 'kubectl apply -f k8s/'
      }
    }
  }

  post {
    success {
      echo "✅ Backend deployed successfully"
    }
    failure {
      echo "❌ Backend deployment failed"
    }
  }
}
