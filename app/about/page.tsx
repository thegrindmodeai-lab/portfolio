"use client";

export default function AboutPage() {
  return (
    <div className="card">

      {/* PAGE HEADER */}
      <div className="about-header">
        <h1 className="about-title">About Me</h1>
        <div className="about-underline"></div>
      </div>

      {/* TWO-COLUMN LAYOUT */}
      <div className="about-columns">

        {/* LEFT COLUMN — BIO */}
        <div className="about-bio">
          <p>
            I am a Counseling Psychologist, Lecturer, and Senior Probation Officer
            with a strong professional background in mental health interventions,
            psychosocial support, rehabilitation, and academic facilitation.
            My work spans government institutions, university teaching, and therapeutic practice —
            enabling me to support individuals and communities through evidence-based
            mental health strategies and holistic psychosocial care.
          </p>

          <p>
            In my role as a Senior Probation Officer (2017–Present), I conduct
            social inquiry assessments, provide counseling and rehabilitation services,
            support reintegration processes, write pre-sentence and advisory reports,
            and facilitate behavior change interventions.
            This work has strengthened my skills in case management,
            restorative justice, crisis management, and community-based rehabilitation.
          </p>

          <p>
            I also serve as an Associate Lecturer at Mount Kenya University, where I teach
            counseling-related coursework, facilitate learner engagement, mentor students,
            supervise assessments, and support academic growth.
            Teaching allows me to merge theory with real-world experience —
            preparing learners for professional practice in mental health, social development,
            and community support systems.
          </p>

          <p>
            Alongside my institutional and academic work, I offer therapy services
            through Mindful Healing Therapy, where I provide counseling, psychosocial support,
            drug and substance use intervention, and mental health guidance.
          </p>

          <p>
            I am passionate about mental wellness, youth mentorship, ethical leadership,
            restorative practices, and building resilient learning and rehabilitation systems
            that promote emotional wellbeing, personal empowerment, and academic success.
          </p>
        </div>

        {/* RIGHT COLUMN — SNAPSHOT */}
        <div className="about-details card">
          <h3 className="about-details-title">Professional Snapshot</h3>

          <ul className="about-details-list">
            <li><strong>Profession:</strong> Counseling Psychologist, Lecturer & Senior Probation Officer</li>
            <li><strong>Teaching Role:</strong> Associate Lecturer, Mount Kenya University</li>
            <li><strong>Therapy Work:</strong> Therapist, Mindful Healing Therapy</li>
            <li><strong>Specialization:</strong> Psychosocial Support, Rehabilitation, Behavioral Change, Trauma Support</li>
            <li><strong>Education:</strong> Master of Arts in Counselling Psychology (Mount Kenya University)</li>
            <li><strong>Bachelor’s Degree:</strong> BA in Gender & Development Studies (Kenyatta University)</li>
            <li><strong>Certifications:</strong> Integrity Assurance Officer (EACC), Leadership & Mentorship Training</li>
            <li><strong>Research Focus:</strong> Psychological impact of remand experiences on inmates</li>
            <li><strong>Location:</strong> Kenya</li>
          </ul>
        </div>

      </div>

      {/* HIGHLIGHTS SECTION */}
      <section className="about-highlights">
        <h2 className="highlight-title">Core Competencies & Strengths</h2>

        <p className="competency-intro">
          My competencies reflect a balance of academic expertise, applied psychology,
          rehabilitation practice, and learner-centered teaching — supporting both
          mental health and academic excellence.
        </p>

        <div className="highlight-grid">

          <div className="highlight-card">
            <h4>Teaching & Academic Facilitation</h4>
            <p>
              I teach counseling psychology courses, guide assessments,
              engage learners, and promote academic excellence in higher education.
            </p>
          </div>

          <div className="highlight-card">
            <h4>Mental Health Interventions</h4>
            <p>
              Skilled in counseling, psychological assessments, trauma support,
              crisis management, and therapy for diverse populations.
            </p>
          </div>

          <div className="highlight-card">
            <h4>Rehabilitation & Reintegration</h4>
            <p>
              Expertise in probation casework, offender supervision, restorative justice,
              and behavior change programs within correctional and community settings.
            </p>
          </div>

          <div className="highlight-card">
            <h4>Research & Publications</h4>
            <p>
              Published research on remand experiences and psychological dispositions
              of inmates in Kiambu Prisons.
            </p>
          </div>

          <div className="highlight-card">
            <h4>Leadership & Ethical Practice</h4>
            <p>
              Trained Integrity Assurance Officer with strong commitment to professionalism,
              ethical leadership, mentorship, and community empowerment.
            </p>
          </div>

        </div>
      </section>

      {/* SOFTWARE & TOOLS SECTION */}
<section className="about-highlights">
  <h2 className="highlight-title">Software & Tools Proficiency</h2>

  <p className="competency-intro">
    I comfortably work with a variety of tools that support research, data management,
    counseling documentation, academic facilitation, and virtual collaboration.
  </p>

  <div className="highlight-grid">

    <div className="highlight-card">
      <h4>Data Analysis Tools</h4>
      <p>
        SPSS, NVivo, Excel, Basic Power BI.
      </p>
    </div>

    <div className="highlight-card">
      <h4>Data Collection Platforms</h4>
      <p>
        ODK, KoboToolbox, Google Forms, CAPI/CATI tools.
      </p>
    </div>

    <div className="highlight-card">
      <h4>Documentation Tools</h4>
      <p>
        Microsoft Word, PowerPoint, PDF writing tools.
      </p>
    </div>

    <div className="highlight-card">
      <h4>Virtual Collaboration</h4>
      <p>
        Zoom, Google Meet, Microsoft Teams.
      </p>
    </div>

  </div>
</section>



    </div>
  );
}
