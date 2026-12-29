FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY backend/pom.xml backend/pom.xml
COPY backend/src backend/src
RUN mvn -f backend/pom.xml -DskipTests package

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/backend/target/*.jar app.jar
# Copy frontend static files so Spring Boot serves them from ./static/
COPY *.html *.css *.js *.png ./static/
COPY assets ./static/assets/
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
