const Experience = () => {
  return (
    <section
      id="experience"
      className="min-h-screen px-6 py-24 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Experience
        </h2>

        <div className="space-y-12">

          {/* Freddie Mac */}
          <div>
            <h3 className="text-2xl font-semibold">
              Freddie Mac
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Software Development Engineer | Sep 2024 - Present
            </p>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              At Freddie Mac, I work on building scalable backend services that support large-scale mortgage processing systems. 
              I develop Java-based microservices and REST APIs that automate borrower eligibility, credit scoring, and income verification workflows used by lenders across the country. 
              My work focuses on improving system performance and reliability by optimizing PostgreSQL queries, implementing Redis caching, and enhancing data processing pipelines that handle millions of loan applications annually. 
              I also contribute to cloud-based infrastructure and automated testing using JUnit and Mockito to ensure reliable deployments and maintain high service availability.
            </p>
          </div>

          {/* Barclays */}
          <div>
            <h3 className="text-2xl font-semibold">
              Barclays
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Software Engineer | Sep 2020 - Jul 2023
            </p>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              At Barclays, I worked on developing backend services for banking platforms that support high-volume financial transactions. 
              I built Java microservices using Spring Boot and Hibernate to manage account operations and payment workflows, handling millions of transactions daily. 
              I implemented event-driven processing using Kafka to enable real-time payment updates and improve system throughput. 
              My responsibilities also included optimizing PostgreSQL queries, containerizing applications with Docker, deploying services to Kubernetes environments, 
              and supporting CI/CD pipelines using Jenkins and Git to streamline production releases and improve system reliability.
            </p>
          </div>

          {/* Saint Louis University */}
          <div>
            <h3 className="text-2xl font-semibold">
              Saint Louis University
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Teaching Assistant | Aug 2024 - Dec 2024
            </p>

            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              As a Teaching Assistant at Saint Louis University, I supported over 50 students in mastering core programming concepts in Java and Python. 
              I led lab sessions, reviewed assignments, and provided one-on-one guidance to strengthen debugging, object-oriented design, 
              and problem-solving skills. I also assisted professors with workshops and assessments, ensuring smooth academic operations and improved learning outcomes. 
              This role strengthened my mentorship, communication, and technical fundamentals.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Experience;