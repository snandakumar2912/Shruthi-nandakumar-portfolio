const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left: Profile Image */}
        <div className="flex justify-center">
          <img
            src="/profile.jpg"
            alt="Shruthi Nandakumar"
            className="w-64 h-64 object-cover rounded-full shadow-lg border-4 border-gray-200 dark:border-gray-700"
          />
        </div>

        {/* Right: Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            Hi, I&apos;m <span className="text-blue-500">Shruthi Nandakumar</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-600 dark:text-gray-300 mb-5">
            Software Engineer
          </h2>

          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            Software Engineer with 4.5+ years of experience building cloud-native,
            scalable, and resilient backend systems using Java, Spring Boot, and
            Microservices. Experienced in AWS, Kubernetes, Terraform, Redis,
            PostgreSQL, Kafka, and event-driven architectures, with strong
            foundations in system design, distributed systems, CI/CD, and
            observability.
            I enjoy building reliable backend platforms, improving API performance,
            automating workflows, and designing systems that can handle
            high-volume enterprise workloads securely and efficiently.
          </p>

          <a
            href="/Shruthi_Nandakumar_Resume.pdf"
            download
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg transition"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}

export default Home;
