"use client";

export default function ProfessionalSummaryPage() {
  return (
    <div className="card">

      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-title">Professional Summary</h1>
        <div className="page-underline"></div>
      </div>

      {/* INTRODUCTION */}
      <section className="summary-section">
        <p>
          I am a Counseling Psychologist, Senior Probation Officer, Lecturer, 
          and Therapist with extensive experience in mental health intervention, 
          psychosocial support, rehabilitation, community corrections, and academic facilitation. 
          My professional journey spans government service, university teaching, clinical practice, 
          and research — giving me a comprehensive understanding of human behavior, 
          restorative justice, and person-centered therapeutic approaches.
        </p>

        <p>
          My work focuses on strengthening emotional wellbeing, enhancing rehabilitation outcomes, 
          developing behavior-change programs, and supporting vulnerable and justice-involved 
          individuals through evidence-based psychosocial interventions.
        </p>
      </section>

      {/* ACADEMIC & TEACHING ENGAGEMENT */}
      <section className="summary-section">
        <h2 className="section-title">Academic & Teaching Engagement</h2>

        <p>
          As an Associate Lecturer at <strong>Mount Kenya University</strong>, I facilitate teaching, 
          assessment, student mentorship, and academic guidance in Counseling Psychology programs. 
          My teaching emphasizes reflective learning, emotional intelligence, research literacy, 
          and the application of psychological principles to real-life settings.
        </p>

        <p>
          I have supervised assessments, supported academic writing, guided research development, 
          and contributed to curriculum delivery in areas such as psychological assessment, 
          counseling skills, trauma management, and social development.
        </p>
      </section>

      {/* PROFESSIONAL EXPERIENCE */}
      <section className="summary-section">
        <h2 className="section-title">Professional Experience Overview</h2>

        <ul className="summary-list">
          <li>
            <strong>Senior Probation Officer (2017–Present):</strong> Experienced in social inquiry, 
            pre-sentence reporting, advisory reports, rehabilitation planning, victim–offender mediation, 
            family counseling, community reintegration, and crime prevention programs.
          </li>

          <li>
            <strong>Associate Lecturer, Mount Kenya University:</strong> Teaching, course facilitation, 
            assessments, mentorship, and supervision of academic growth.
          </li>

          <li>
            <strong>Therapist, Mindful Healing Therapy:</strong> Providing counseling, trauma support, 
            drug & substance use therapy, and mental health guidance to adolescents and adults.
          </li>

          <li>
            <strong>Research Experience:</strong> Participated in large-scale surveys and field research 
            with Kimetrica, KNBS, and national data collection projects — applying digital tools such as 
            CAPI, KoboToolbox, and ODK.
          </li>

          <li>
            <strong>Case Management & Rehabilitation:</strong> Skilled in crisis intervention, 
            offender supervision, behavior-change programs, restorative justice, and structured 
            rehabilitation support.
          </li>

          <li>
            <strong>Software & Tools Proficiency:</strong> Competent in SPSS, NVivo, Excel, ODK/Kobo, 
            Microsoft Office, Google Suite, virtual teaching tools (Zoom, Google Meet), and digital 
            documentation/reporting systems.
          </li>
        </ul>
      </section>

      {/* CORE STRENGTHS */}
      <section className="summary-section">
        <h2 className="section-title">Core Strengths</h2>

        <div className="highlight-grid">

          <div className="highlight-card">
            <h4>Psychosocial Support</h4>
            <p>
              Skilled in counseling, psychological assessments, trauma support, and therapeutic engagement 
              for diverse populations including justice-involved individuals.
            </p>
          </div>

          <div className="highlight-card">
            <h4>Rehabilitation & Reintegration</h4>
            <p>
              Expertise in offender supervision, behavior modification, restorative justice, 
              and family/community reintegration models.
            </p>
          </div>

          <div className="highlight-card">
            <h4>Academic Mentorship</h4>
            <p>
              Supporting learners in research development, personal growth, career direction, 
              and academic performance improvement.
            </p>
          </div>

          <div className="highlight-card">
            <h4>Research & Analysis</h4>
            <p>
              Trained in qualitative and quantitative research methodologies, data analysis, 
              documentation, and publication writing.
            </p>
          </div>

          <div className="highlight-card">
            <h4>Ethical & Professional Conduct</h4>
            <p>
              Integrity Assurance Officer (EACC) trained, with a strong commitment to 
              ethical leadership, accountability, confidentiality, and professional practice.
            </p>
          </div>

        </div>
      </section>

      {/* SUMMARY STATEMENT */}
      <section className="summary-section">
        <h2 className="section-title">Summary Statement</h2>

        <p>
          I am dedicated to advancing mental health, strengthening rehabilitation systems, 
          promoting academic excellence, and supporting community wellbeing through counseling, 
          research, teaching, and ethical leadership. With a blended background in psychology, 
          social development, and community corrections, I am well positioned to contribute 
          meaningfully as a Lecturer, mental health practitioner, researcher, and mentor.
        </p>
      </section>

    </div>
  );
}
