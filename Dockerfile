# syntax=docker/dockerfile:1.4
FROM maven:3.9.5-eclipse-temurin-17 AS build
WORKDIR /app

# Cache dependencies with BuildKit cache mount
COPY pom.xml .
RUN --mount=type=cache,target=/root/.m2 mvn -B -q dependency:go-offline

# Copy sources
COPY src ./src

# Build with cached .m2
RUN --mount=type=cache,target=/root/.m2 mvn -B -q clean package -DskipTests

# alpine-вариант иногда ломается на скачивании метаданных в DockerHub (EOF).
# Используем стабильный JRE образ без alpine.
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]

