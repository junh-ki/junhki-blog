import { useEffect } from 'react';

export default function PortfolioPage(): JSX.Element {
  useEffect((): void => {
    document.title = 'Portfolio | JunhKi';
  }, []);

  return (
    <div className="container pb-4">
      <section className="cv-section shadow-sm border rounded-3 p-4 p-md-5 mb-4">
        <h2 className="mb-2">Professional Summary</h2>
        <p className="text-secondary mb-0">
          Senior Software Engineer with 6+ years of experience building scalable backend and full-stack systems across leasing, healthcare, insurance, travel, and automotive domains. Strong in microservices and cloud-native architecture on AWS/Azure, with Java, Kotlin (Spring Boot, Quarkus) and PostgreSQL-backed, multi-tenant backends, Kafka-driven data pipelines, and React/TypeScript frontends verified end-to-end with Playwright. Known for elevating engineering standards through clean, maintainable code and technical ownership.
        </p>
      </section>

      <section className="cv-section shadow-sm border rounded-3 p-4 p-md-5 mb-4">
        <h3 className="mb-4">Experience</h3>
        <div className="cv-timeline">
          <article className="cv-timeline-item">
            <div className="cv-timeline-meta">Jul 2026 - Present</div>
            <h5 className="mb-1">Senior Software Engineer &middot; Bikeleasing-Service GmbH &amp; Co. KG</h5>
            <p className="text-secondary mb-0">B2B leasing platform for employee bike programs.</p>
          </article>
          <article className="cv-timeline-item">
            <div className="cv-timeline-meta">Sep 2025 - Jul 2026</div>
            <h5 className="mb-1">KoSyMa GmbH / Epikur Software GmbH &amp; Co. KG</h5>
            <p className="text-secondary mb-3">KoSyMa, a joint venture in the German psychotherapy healthcare sector, shut down its development team in April 2026; the team was absorbed by sponsor Epikur Software GmbH &amp; Co. KG, where the role continued.</p>
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-2">
                <h6 className="mb-1">Senior Software Engineer &middot; Epikur Software GmbH &amp; Co. KG</h6>
                <small className="text-secondary">Apr 2026 - Jul 2026</small>
              </div>
              <p className="text-secondary mb-0">Built a Kotlin/Spring AI backend for the &quot;TINA&quot; chatbot assistant, integrating an OpenSearch-based RAG system and Azure Foundry for AI-powered features.</p>
            </div>
            <div>
              <div className="d-flex justify-content-between align-items-baseline flex-wrap gap-2">
                <h6 className="mb-1">Software Engineer &middot; KoSyMa GmbH</h6>
                <small className="text-secondary">Sep 2025 - Apr 2026</small>
              </div>
              <p className="text-secondary mb-0">Designed and delivered specification-compliant, multi-tenant messaging backend services with Quarkus and PostgreSQL persistence, migrating from AWS S3-backed single-tenancy to enable scalable, safe multi-tenancy. Built and enhanced React/TypeScript web clients with Playwright-based verification aligned with Gematik requirements.</p>
            </div>
          </article>
          <article className="cv-timeline-item">
            <div className="cv-timeline-meta">Apr 2024 - Sep 2025</div>
            <h5 className="mb-1">Java Full Stack Engineer &middot; HDI AG</h5>
            <p className="text-secondary mb-0">Developed a global insurance platform managing liability products across multiple countries with Spring Boot. Led legacy insurance data migration via document import and AI-based data extraction, handling AI training, PDF conversion, async processing, and infrastructure setup. Refactored data access and DTO layers by centralizing logic across controllers and services, improving scalability and reducing error rates.</p>
          </article>
          <article className="cv-timeline-item">
            <div className="cv-timeline-meta">Jun 2021 - Apr 2024</div>
            <h5 className="mb-1">Java Backend Engineer &middot; Holidu GmbH</h5>
            <p className="text-secondary mb-0">Built an SEO-optimized vacation rental search platform serving millions of users globally. Developed async pipelines to track trending keywords and integrated Google Ads performance data into BI systems, feeding insights into cache to dynamically generate SEO content. Designed internal CMS tooling to streamline marketing workflows and reduce time-to-market, and established Grafana-based observability for real-time monitoring and alerting across services. Spearheaded the migration from monolith to microservices, reducing inter-team deployment bottlenecks and improving system modularity.</p>
          </article>
          <article className="cv-timeline-item">
            <div className="cv-timeline-meta">Jul 2020 - May 2021</div>
            <h5 className="mb-1">Master&apos;s Thesis Intern &middot; Robert Bosch GmbH</h5>
            <p className="text-secondary mb-0">Designed and implemented an anti-tampering diagnostic system to detect NOx emission fraud, from CAN data capture to cloud-based visualization with Grafana. Delivered a fully functional PoC with <a href="https://dias-kuksa-doc.readthedocs.io/en/latest/" target="_blank" rel="noreferrer">publicly accessible documentation</a> and authored an award-winning paper presented at Eclipse SAAM Mobility 2021.</p>
          </article>
          <article className="cv-timeline-item">
            <div className="cv-timeline-meta">Mar 2019 - Mar 2020</div>
            <h5 className="mb-1">Research Assistant &middot; Fachhochschule Dortmund</h5>
            <p className="text-secondary mb-0">Developed analysis tooling for real-time automotive systems, participated in <a href="https://summerofcode.withgoogle.com/archive/2019/projects/6207209711599616" target="_blank" rel="noreferrer">Google Summer of Code 2019</a>, and co-authored conference publications.</p>
          </article>
        </div>
      </section>

      <section className="cv-section shadow-sm border rounded-3 p-4 p-md-5 mb-4">
        <h3 className="mb-4">Core Skills</h3>
        <div className="row g-3">
          <div className="col-md-6 col-lg-3">
            <div className="cv-skill-card">
              <h6>Backend</h6>
              <p className="text-secondary mb-0">Java, Kotlin, Spring Boot, Quarkus, Python, FastAPI, jOOQ, Flyway, Kafka, Maven/Gradle</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="cv-skill-card">
              <h6>Frontend</h6>
              <p className="text-secondary mb-0">React, TypeScript, JavaScript, Angular/Nx, Playwright, Cypress</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="cv-skill-card">
              <h6>Cloud and DevOps</h6>
              <p className="text-secondary mb-0">AWS, AWS CDK, Azure, Docker, Kubernetes, Helm, Jenkins, GitHub Actions, ArgoCD</p>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="cv-skill-card">
              <h6>Data and Observability</h6>
              <p className="text-secondary mb-0">PostgreSQL, Redis, Elasticsearch, Grafana, Kibana, Logstash</p>
            </div>
          </div>
        </div>
      </section>

      <div className="row g-3">
        <section className="col-lg-6">
          <div className="cv-section shadow-sm border rounded-3 p-4 h-100">
            <h4 className="mb-3">Education</h4>
            <div className="mb-3">
              <h6 className="mb-1">M.Eng in Embedded Systems</h6>
              <p className="text-secondary mb-1">Fachhochschule Dortmund, Germany</p>
              <small className="text-secondary">Oct 2018 - Apr 2021 | CGPA 1.6 (German scale)</small>
            </div>
            <div>
              <h6 className="mb-1">B.Sc in Mechatronics Engineering</h6>
              <p className="text-secondary mb-1">Korea Polytechnic University, South Korea</p>
              <small className="text-secondary">Mar 2010 - Feb 2018 | CGPA 3.5 (Korean scale)</small>
            </div>
          </div>
        </section>
        <section className="col-lg-6">
          <div className="cv-section shadow-sm border rounded-3 p-4 h-100">
            <h4 className="mb-3">Publications and Honors</h4>
            <ul className="mb-0 ps-3">
              <li className="mb-2">
                <a href="https://ceur-ws.org/Vol-3028/D2-02-ESAAMM_2021_paper_3.pdf" target="_blank" rel="noreferrer">
                  Eclipse KUKSA.val for SCR Anti-Tampering Monitoring in Heavy Vehicles (2021)
                </a>
              </li>
              <li className="mb-2">
                <a href="https://www.researchgate.net/publication/335137686" target="_blank" rel="noreferrer">
                  CPU-GPU Response Time and Mapping Analysis for High-Performance Automotive Systems (2019)
                </a>
              </li>
              <li className="mb-0">
                <a href="https://events.eclipse.org/2021/saam-mobility/" target="_blank" rel="noreferrer">
                  Best Paper Award - Eclipse Foundation SAAM Mobility (2021)
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}


