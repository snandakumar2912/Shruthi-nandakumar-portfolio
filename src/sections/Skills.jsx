export default function Skills() {
  const skills = [
    "Java", "Spring Boot", "Spring MVC", "Hibernate (JPA)", "Microservices",
  "REST APIs", "JDBC", "Node.js", "React.js",

  "Apache Kafka", "RabbitMQ", "Event-Driven Architecture",

  "AWS (EC2, S3, RDS, Lambda, API Gateway)", "Docker", "Kubernetes",
  "Terraform", "Jenkins", "GitHub Actions", "CI/CD Pipeline Automation",
  "Maven", "Gradle",

  "PostgreSQL", "MySQL", "MongoDB", "Redis",
  "Database Design", "SQL Query Optimization", "Performance Tuning",

  "Spring Security", "OAuth2", "JWT", "RBAC",

  "JUnit", "Mockito", "Integration Testing", "Load Testing",
  "API Testing (Postman)",

  "Swagger", "Git", "GitHub", "GitLab",
  "IntelliJ IDEA", "Visual Studio Code",

  "Agile", "Scrum", "Kanban", "JIRA", "Confluence",
  "Sprint Planning", "Code Reviews"
  ];

  return (
    <section
      id="skills"
      className="min-h-screen px-6 md:px-20 py-24 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Skills
        </h2>

        <div className="flex flex-wrap gap-3 justify-center">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="
                px-4 py-2 rounded-lg text-sm font-medium
                bg-white dark:bg-gray-800
                text-gray-800 dark:text-gray-200
                border border-gray-200 dark:border-gray-700
                hover:bg-blue-50 dark:hover:bg-gray-700
                transition
              "
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
