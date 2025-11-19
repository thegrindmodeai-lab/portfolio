"use client";

import Image from "next/image";

export default function HomePage() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="hero-wrapper">

        {/* LEFT TEXT */}
        <div className="hero-text-block">
          
          {/* SMALL LABEL */}
          <div className="hero-label">
            <p className="hero-label-text">Professional Profile</p>
            <div className="hero-label-line"></div>
          </div>

          {/* NAME */}
          <div className="hero-name-block">
            <h1 className="hero-name">Patricia Abenyo</h1>
            <div className="hero-name-line"></div>
          </div>

          {/* TITLE */}
          <h2 className="hero-title">Counseling Psychologist & Lecturer</h2>

          {/* BIO */}
          <p className="hero-bio">
            I am an accomplished Counseling Psychologist, Lecturer, and Senior Probation 
            Officer with over 7 years of experience in mental health practice, rehabilitation, 
            psychosocial support, mentorship, and corrective behavioral interventions.  
            I specialize in counseling, behavioral assessment, restorative justice, 
            and psychosocial programming within community, academic, and institutional settings.
          </p>

          {/* CONTACT INFO */}
          <div className="hero-contact">
            <p><strong>Email:</strong> pabenyo@gmail.com</p>
            <p><strong>Phone:</strong> +254743801688 / +254701616144</p>
            <p><strong>Address:</strong> 1748-01000</p>

            <p>
              <strong>LinkedIn:</strong>{" "}
              <a
                href="https://www.linkedin.com/in/patricia-abenyo-a9a198139"
                className="hero-link"
              >
                View Profile →
              </a>
            </p>
          </div>
        </div>

        {/* RIGHT PHOTO */}
        <div className="hero-photo-container">
          <Image
            src="/profile2.jpg"
            alt="Profile Photo"
            width={230}
            height={230}
            className="hero-photo"
          />
        </div>

      </section>

      {/* SUMMARY CARDS */}
      <div className="summary-grid">
        <div className="card">
          <h3 className="summary-title">Experience</h3>
          <p>Senior Probation Officer, Lecturer, Trainer & Therapist</p>
        </div>

        <div className="card">
          <h3 className="summary-title">Academic Qualifications</h3>
          <p>Master of Arts in Counseling Psychology, BA in Gender & Development Studies</p>
        </div>

        <div className="card">
          <h3 className="summary-title">Research Areas</h3>
          <p>Mental Health, Rehabilitation, Social Behavior, Crime Prevention</p>
        </div>

        <div className="card">
          <h3 className="summary-title">Publications</h3>
          <p>Influence of Remand Experiences on Psychological Dispositions (2023)</p>
        </div>
      </div>
    </div>
  );
}
