pipeline {
    agent any

    stages {
        stage('Git 버전 확인') {
            steps {
                bat 'git --version'
            }
        }

        stage('코드 내려받기') {
            steps {
                git credentialsId: 'jenkins-github-token', url: 'https://github.com/SOL-hub/boardGetto_final.git'
            }
        }

        stage('Yarn 설치') {
            steps {
                bat 'corepack enable'
                bat 'yarn install'
            }
        }

        stage('빌드') {
            steps {
                bat 'yarn build'
            }
        }
    }
}
