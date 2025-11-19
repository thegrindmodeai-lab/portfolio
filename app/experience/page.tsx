"use client";

export default function ExperiencePage() {
  return (
    <div className="card">

      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-title">Professional Experience</h1>
        <div className="page-underline"></div>
      </div>

      {/* SECTION: SENIOR PROBATION OFFICER */}
      <section className="exp-section">
        <h2 className="section-title">Senior Probation Officer</h2>
        <p className="exp-org"><strong>Probation & Aftercare Service, Kenya</strong></p>
        <p className="exp-duration">2017 – Present</p>

        <div className="exp-description">
          <p>
            As a Senior Probation Officer, I provide professional assessment,
            rehabilitation planning, psychosocial support, and community reintegration
            services to individuals in the criminal justice system. I prepare Social
            Inquiry Reports, Pre-sentence Reports, Supervision Plans, and Aftercare
            Assessments to support judicial decision-making and offender rehabilitation.
          </p>

          <p>
            I facilitate restorative justice processes, crime prevention initiatives,
            behavioural change programs, family therapy, and counselling
            interventions. My work involves close collaboration with courts,
            correctional institutions, law enforcement, community structures, and
            multidisciplinary partners to promote rehabilitation and reduce recidivism.
          </p>

          <p>
            This role has strengthened my skills in psychological assessment, crisis
            intervention, offender case management, trauma support, and community-based
            rehabilitation strategies.
          </p>
        </div>
      </section>

      {/* SECTION: ASSOCIATE LECTURER */}
      <section className="exp-section">
        <h2 className="section-title">Associate Lecturer</h2>
        <p className="exp-org"><strong>Mount Kenya University</strong></p>
        <p className="exp-duration">2025 – Present</p>

        <div className="exp-description">
          <p>
            I teach and facilitate learning in Counselling Psychology programs through
            lectures, assessments, student mentorship, practicum supervision, and
            academic guidance. I support learners in understanding psychological theory,
            counselling practice, research methods, and ethical principles.
          </p>

          <p>
            My teaching approach integrates real-world practice from the criminal
            justice system, mental health work, and therapeutic interventions to
            support experiential learning. I mentor students academically, emotionally,
            and professionally, fostering reflective practice and personal growth.
          </p>

          <p>
            I also assist students in career development, academic writing, research
            proposal development, and community engagement initiatives.
          </p>
        </div>
      </section>

      {/* SECTION: THERAPIST */}
      <section className="exp-section">
        <h2 className="section-title">Therapist</h2>
        <p className="exp-org"><strong>Mindful Healing Therapy</strong></p>
        <p className="exp-duration">2025 – Present</p>

        <div className="exp-description">
          <p>
            I offer counselling and mental health support to adolescents and adults,
            addressing trauma, anxiety, stress, grief, behavioural concerns, and
            relational challenges. I conduct psychological assessments and provide
            individualized therapeutic interventions.
          </p>

          <p>
            I also facilitate personal development coaching, substance-use counselling,
            career guidance, and resilience-building programs that empower clients to
            improve their emotional wellbeing and life outcomes.
          </p>

          <p>
            This role strengthens my applied psychological practice and complements my
            academic and community-based rehabilitation work.
          </p>
        </div>
      </section>

      {/* RESEARCH EXPERIENCE */}
      <section className="exp-section">
        <h2 className="section-title">Research Experience</h2>

        <div className="exp-description">
          <p>
            I have been actively engaged in academic and field research in psychology,
            criminology, social behaviour, and community development. My notable work
            includes:
          </p>

          <ul className="exp-list">
            <li>
              <strong>Postgraduate Research:</strong>{" "}
              <em>“Effects of Remand Experiences on Psychological Disposition of Inmates in Selected Prisons in Kiambu County.”</em>
              This study examined how confinement, uncertainty, and institutional conditions
              influence inmate psychological wellbeing.
            </li>

            <li>
              <strong>Field Research:</strong> Work with{" "}
              <strong>Kimetrica</strong>, <strong>Kenya National Bureau of Statistics (KNBS)</strong>, 
              <strong>Centum</strong>, and other organizations in large-scale data collection, 
              household surveys, socio-economic assessments, and community studies.
            </li>

            <li>
              Expertise in quantitative and qualitative methodologies, tool development, 
              data collection, analysis, interpretation, and report writing.
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION: PROFESSIONAL COMPETENCIES */}
      <section className="exp-section">
        <h2 className="section-title">Key Professional Competencies</h2>

        <ul className="exp-list">
          <li>Psychological Assessment & Counseling</li>
          <li>Rehabilitation & Case Management</li>
          <li>Mental Health & Psychosocial Support</li>
          <li>Crisis Intervention & Trauma Response</li>
          <li>Restorative Justice & Community Reintegration</li>
          <li>Teaching, Curriculum Delivery & Student Mentorship</li>
          <li>Research, Data Collection & Academic Writing</li>
        </ul>
      </section>

    </div>
  );
}
