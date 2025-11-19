"use client";

export default function PublicationsPage() {
  return (
    <div className="card">

      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-title">Publications</h1>
        <div className="page-underline"></div>
      </div>

      {/* INTRODUCTION */}
      <section className="pub-intro">
        <p>
          My academic work focuses on mental health, rehabilitation psychology, social behaviour,
          and the experiences of individuals within correctional environments. I am committed to
          producing research that informs evidence-based counselling practice and strengthens
          policy and rehabilitation approaches within Kenya’s criminal justice and social support systems.
        </p>
      </section>

      {/* MAIN PUBLICATION */}
      <section className="pub-section">
        <h2 className="section-title">Primary Academic Publication</h2>

        <div className="pub-card">
          <h3 className="pub-title">
            Effects of Remand Experiences on the Psychological Disposition of Inmates
            in Selected Prisons in Kiambu County, Kenya
          </h3>

          <p className="pub-meta">
            <strong>Type:</strong> Research Project<br />
            <strong>Institution:</strong> Mount Kenya University<br />
            <strong>Supervisor:</strong> Dr. Florence K’Okul<br />
            <strong>Year:</strong> 2023
          </p>

          <p>
            This research examined how remand experiences influence inmates’ emotional,
            cognitive, and behavioural functioning within selected prisons in Kiambu County.
            The study explored major psychological stressors faced during remand, including
            uncertainty about case outcomes, prolonged detention, disrupted family ties,
            exposure to traumatic environments, and the strain of institutional living.
          </p>

          <p>
            Findings showed that remand detention significantly affects psychological wellbeing,
            contributing to increased vulnerability to anxiety, depression, hopelessness,
            aggression, and diminished coping capacity. The study recommended enhanced mental
            health services, timely legal processes, strengthened psychosocial support, and
            rehabilitative programming within remand facilities to safeguard inmate wellbeing.
          </p>

          <a
            href="https://docs.google.com/document/d/1YHn2z9xhPy7iYhisAj_D_Tt0JqzIP3YlNQFV2jeHQbE/edit"
            target="_blank"
            className="research-link"
          >
            View Full Publication →
          </a>
        </div>
      </section>

      {/* FUTURE PUBLICATION AREAS */}
      <section className="pub-section">
        <h2 className="section-title">Future Publication Areas</h2>

        <ul className="pub-list">
          <li>Mental health interventions for vulnerable and justice-involved populations</li>
          <li>Correctional rehabilitation and reintegration frameworks</li>
          <li>Trauma-informed counselling and crisis intervention</li>
          <li>Youth development, mentorship, and behaviour change</li>
          <li>Restorative justice and community-based healing models</li>
          <li>Psychosocial support systems within institutional settings</li>
        </ul>
      </section>

    </div>
  );
}
