"use client";

export default function ResearchPage() {
  return (
    <div className="card">

      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-title">Research Work</h1>
        <div className="page-underline"></div>
      </div>

      {/* INTRODUCTION */}
      <section className="research-intro">
        <p>
          My research explores the psychological experiences of individuals within correctional
          environments, mental health interventions, behaviour change processes, and the social
          factors influencing human development. I focus on rehabilitation psychology, the
          psychological impact of incarceration, and community reintegration.
        </p>

        <p>
          My work reflects a commitment to strengthening mental health systems, improving
          rehabilitation frameworks, and contributing to evidence-based practices in counselling,
          criminal justice, and social development.
        </p>
      </section>

      {/* MAIN RESEARCH PROJECT */}
      <section className="research-section">
        <h2 className="section-title">Primary Research Study</h2>

        <div className="research-card">
          <h3 className="research-title">
            Effects of Remand Experiences on the Psychological Disposition of Inmates
            in Selected Prisons in Kiambu County, Kenya
          </h3>

          <p className="research-meta">
            <strong>Institution:</strong> Mount Kenya University<br />
            <strong>Supervisor:</strong> Dr. Florence K’Okul<br />
            <strong>Year:</strong> 2023
          </p>

          <p>
            This study investigated how remand detention affects the emotional, cognitive, and
            behavioural functioning of inmates in selected prisons within Kiambu County. The research
            highlighted key stressors experienced during remand, including prolonged uncertainty,
            isolation, case delays, overcrowding, exposure to traumatic conditions, and weakened
            family and social support systems.
          </p>

          <p>
            Findings showed that extended remand periods significantly influence psychological
            wellbeing and place inmates at greater risk of distress, anxiety, depression, and
            behavioural challenges. The study recommended enhanced psychosocial support, improved
            mental health services, structured rehabilitative programmes, and timely legal processes
            to safeguard inmate wellbeing.
          </p>

          <a
            href="https://docs.google.com/document/d/1YHn2z9xhPy7iYhisAj_D_Tt0JqzIP3YlNQFV2jeHQbE/edit"
            target="_blank"
            className="research-link"
          >
            View Full Research →
          </a>
        </div>
      </section>

      {/* RESEARCH INTERESTS */}
      <section className="research-section">
        <h2 className="section-title">Research Interests</h2>

        <ul className="research-list">
          <li>Correctional psychology and rehabilitation</li>
          <li>Mental health and psychosocial support systems</li>
          <li>Behaviour change and reintegration programs</li>
          <li>Trauma, resilience, and emotional wellbeing</li>
          <li>Youth development and mentorship</li>
          <li>Counselling interventions in institutional settings</li>
          <li>Restorative justice and community-based rehabilitation</li>
        </ul>
      </section>

      {/* FUTURE RESEARCH GOALS */}
      <section className="research-section">
        <h2 className="section-title">Future Research Goals</h2>

        <p>
          As I continue to grow in my academic and professional career, I aim to expand my research
          into areas that promote stronger connections between psychological theory and practical
          rehabilitation outcomes. My future goals include:
        </p>

        <ul className="research-list">
          <li>Developing structured psychosocial interventions for correctional facilities.</li>
          <li>Exploring family-based and community-centred rehabilitation models.</li>
          <li>Investigating mental health challenges among justice-involved youth.</li>
          <li>Strengthening evidence-based teaching in counselling psychology programs.</li>
          <li>Collaborating on multi-disciplinary research to improve mental wellbeing.</li>
        </ul>
      </section>

    </div>
  );
}
