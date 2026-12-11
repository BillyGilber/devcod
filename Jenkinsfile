pipeline {
  agent any

  stages {
    stage('Test') {
      steps {
        sh 'node --version'
        sh 'npm test'
      }
    }
  }
}
pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
        stage('Test') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'npm install'
                sh 'npm test'
            }
        }
    }
}
