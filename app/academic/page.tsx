"use client";

export default function AcademicPage() {
  return (
    <div className="card">

      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-title">Academic Qualifications</h1>
        <div className="page-underline"></div>
      </div>

      {/* FORMAL EDUCATION */}
      <section className="edu-section">
        <h2 className="section-title">Formal Education</h2>

        <div className="edu-timeline">

          {/* Masters */}
          <div className="edu-item">
            <div className="edu-year">Masters • 2024</div>
            <div className="edu-content">
              <h3 className="edu-degree">Master of Arts in Counselling Psychology</h3>
              <p className="edu-school">Mount Kenya University</p>
              <p className="edu-description">
                Specialized in psychological assessment, mental health intervention, 
                counseling theories, trauma management, and research in counselling psychology. 
                Completed a research thesis on the psychological disposition of inmates based on 
                remand experiences.
              </p>
            </div>
          </div>

          {/* Bachelor's */}
          <div className="edu-item">
            <div className="edu-year">Bachelor’s • 2016</div>
            <div className="edu-content">
              <h3 className="edu-degree">Bachelor of Arts in Gender & Development Studies</h3>
              <p className="edu-school">Kenyatta University</p>
              <p className="edu-description">
                Graduated with Second Class Upper Division. Trained in gender analysis, 
                social systems, community development, public policy, development planning, 
                and social empowerment initiatives.
              </p>
            </div>
          </div>

          {/* Certificate – Leadership */}
          <div className="edu-item">
            <div className="edu-year">Certificate • 2015</div>
            <div className="edu-content">
              <h3 className="edu-degree">
                Leadership Development & Mentorship Programme
              </h3>
              <p className="edu-school">Kenyatta University</p>
              <p className="edu-description">
                Earned a Distinction. Training included leadership competencies, 
                student mentorship, communication, problem-solving, and professional ethics.
              </p>
            </div>
          </div>

          {/* Certificate – Computer Applications */}
          <div className="edu-item">
            <div className="edu-year">Certificate • 2010</div>
            <div className="edu-content">
              <h3 className="edu-degree">Computer Applications</h3>
              <p className="edu-school">Juluok Computer College</p>
              <p className="edu-description">
                Distinction. Covered Microsoft Office Suite, ICT basics, digital literacy, 
                and data management skills.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="cert-section">
        <h2 className="section-title">Certifications & Professional Training</h2>

        <div className="cert-grid">

          <div className="cert-card"><h3>Integrity Assurance Officer</h3><p>Ethics & Anti-Corruption Commission</p></div>
          <div className="cert-card"><h3>Trauma Counseling Training</h3><p>Probation & Aftercare / Mental Health Institutions</p></div>
          <div className="cert-card"><h3>Psychosocial Support Training</h3><p>Probation & Aftercare Services</p></div>
          <div className="cert-card"><h3>Paralegal Officer Training</h3><p>Criminal Justice & Legal Processes</p></div>
          <div className="cert-card"><h3>Customer Satisfaction & Service Excellence</h3></div>
          <div className="cert-card"><h3>Guidance & Counselling Training</h3><p>Enhancing Capacity Building Programme (ECBP)</p></div>
          <div className="cert-card"><h3>Safety & Health at Work</h3></div>
          <div className="cert-card"><h3>HIV/AIDS, Mental Health & Awareness Training</h3></div>
          <div className="cert-card"><h3>Social Psychology Training</h3></div>
          <div className="cert-card"><h3>Crime Prevention & Community Safety</h3></div>
          <div className="cert-card"><h3>Child Welfare & Protection Training</h3></div>
          <div className="cert-card"><h3>Human Growth & Development Training</h3></div>

        </div>
      </section>

    </div>
  );
}
