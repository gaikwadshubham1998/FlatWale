# FLATWALE Backend (Spring Boot + H2 / TiDB + Render)

## 1. Run Locally (Default H2 File Database)
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```
- **Customer Website**: `http://localhost:8080/index.html`
- **Admin CMS**: `http://localhost:8080/admin-login.html` (`admin` / `admin123`)
- **H2 Console**: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:file:./data/flatwale;AUTO_SERVER=TRUE`)

---

## 2. Connect Local Server to TiDB Cloud
1. Create a free Serverless cluster in [TiDB Cloud](https://tidbcloud.com/) and create a database named `flatwale`.
2. Set your TiDB environment variables in PowerShell and activate the `tidb` profile:
```powershell
$env:SPRING_PROFILES_ACTIVE="tidb"
$env:TIDB_HOST="gateway01.ap-southeast-1.prod.aws.tidbcloud.com"
$env:TIDB_PORT="4000"
$env:TIDB_DATABASE="flatwale"
$env:TIDB_USERNAME="your-tidb-username"
$env:TIDB_PASSWORD="your-tidb-password"
cd backend
.\mvnw.cmd spring-boot:run
```
Hibernate will automatically create and seed the tables (`properties`, `hero_slides`, `testimonials`, `partners`, `articles`, `site_settings`, `inquiries`) in TiDB!

---

## 3. Deploy on Render (Connected to TiDB)
This repository includes a `Dockerfile` and `render.yaml` at the root.
1. Push your repo to GitHub.
2. In **Render**, click **New + -> Blueprint** (or **Web Service -> Docker**) and select your repository.
3. Set the environment variables in Render:
   - `SPRING_PROFILES_ACTIVE` = `tidb`
   - `TIDB_HOST`, `TIDB_PORT` (`4000`), `TIDB_DATABASE` (`flatwale`), `TIDB_USERNAME`, `TIDB_PASSWORD`
   - `ADMIN_USERNAME` and `ADMIN_PASSWORD`
4. Render will build the Docker image, serve both the Spring Boot API and the frontend, and connect to TiDB Cloud!
