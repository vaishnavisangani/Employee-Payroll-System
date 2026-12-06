# Employee Payroll Management System

This project is a web-based Employee Payroll Management System developed using Java and Spring Boot. The main idea behind building this application was to make employee information and payroll-related work easier to organize and manage in one place.

I developed this project to get practical experience with Java backend development, database connectivity, REST-based applications, and deployment.

## About the Project

Managing employee details and salary records manually can become difficult when the information increases. This application provides a centralized system for handling employee and payroll information.

The backend is developed using Spring Boot, while MySQL is used for database storage.

## Technologies Used

| Technology | Purpose |
|---|---|
| Java 17 | Main programming language |
| Spring Boot | Backend development |
| Spring Data JPA | Database operations |
| Spring Security | Application security |
| MySQL | Database management |
| Maven | Dependency management |
| HTML, CSS, JavaScript | Web technologies, where used |
| Docker | Container configuration |
| Render | Application deployment |

## Main Functional Areas

- Employee information management
- Payroll record management
- Database integration with MySQL
- Backend development using Spring Boot
- Input validation
- Application security
- Support libraries for PDF and Excel generation

## Project Structure

```text
Employee-Payroll-System/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   └── resources/
│   │
│   └── test/
│
├── .mvn/
├── Dockerfile
├── mvnw
├── mvnw.cmd
├── pom.xml
├── system.properties
└── README.md
```

## Running the Project Locally

Follow these steps to run the application on your system.

**1. Clone the repository**

```bash
git clone https://github.com/vaishnavisangani/Employee-Payroll-System.git
```

**2. Open the project**

Open the downloaded folder in IntelliJ IDEA or your preferred Java IDE.

**3. Configure MySQL**

- Create a MySQL database.
- Open `application.properties`.
- Configure your database URL, username and password according to your local MySQL setup.
- Keep your database credentials private.

**4. Build the project**

```bash
mvn clean install
```

**5. Run the application**

```bash
mvn spring-boot:run
```

The application will start on the configured local server port.

## Deployment

The application is deployed using Render.

**Live Application:** https://employee-payroll-system-64pv.onrender.com

## What I Learned

While developing this project, I got hands-on experience with:

- Working with Java and Spring Boot.
- Understanding backend application structure.
- Connecting a Java application with MySQL.
- Using Maven to manage project dependencies.
- Understanding database operations using JPA.
- Configuring and deploying an application on Render.
- Identifying and resolving development and deployment issues.

## Future Improvements

I would like to improve the application further by adding more payroll-related features, improving the user interface, and making the application more convenient to use.

---

**Developed by Vaishnavi Sangani**

GitHub: https://github.com/vaishnavisangani
