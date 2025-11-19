"use client";

export default function SoftwareToolsPage() {
  return (
    <div className="card">

      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-title">Software & Tools</h1>
        <div className="page-underline"></div>
      </div>

      {/* INTRODUCTION */}
      <section className="tools-intro">
        <p>
          I am proficient in a wide range of digital tools that support research,
          data analysis, psychosocial documentation, academic work, and professional 
          communication. These tools enhance the quality, accuracy, and efficiency 
          of my work across institutional, academic, and therapeutic environments.
        </p>
      </section>

      {/* TOOLS GRID */}
      <section className="tools-section">
        <h2 className="section-title">Core Software & Digital Tools</h2>

        <div className="tools-grid">

          {/* Data Analysis Tools */}
          <div className="tool-card">
            <h3>Data Analysis & Research Tools</h3>
            <p>
              SPSS, NVivo, Microsoft Excel (Advanced), Basic Power BI  
            </p>
          </div>

          {/* Data Collection Tools */}
          <div className="tool-card">
            <h3>Data Collection & Field Tools</h3>
            <p>
              ODK, KoboToolbox, Google Forms, CAPI & CATI survey tools  
            </p>
          </div>

          {/* Documentation Tools */}
          <div className="tool-card">
            <h3>Documentation & Reporting</h3>
            <p>
              Microsoft Word, Microsoft PowerPoint, PDF creation tools,
              professional report-writing formats  
            </p>
          </div>

          {/* Virtual Communication Tools */}
          <div className="tool-card">
            <h3>Virtual Collaboration & Communication</h3>
            <p>
              Zoom, Google Meet, Microsoft Teams, Gmail  
            </p>
          </div>

          {/* Digital Productivity Tools */}
          <div className="tool-card">
            <h3>Digital Productivity Tools</h3>
            <p>
              Google Workspace (Docs, Sheets, Drive), Cloud storage platforms,
              Task and project management tools  
            </p>
          </div>

          {/* Counseling & Psychosocial Tools */}
          <div className="tool-card">
            <h3>Counseling & Psychosocial Practice Tools</h3>
            <p>
              Digital case management templates, standardized assessment forms,
              structured psychosocial documentation tools  
            </p>
          </div>

        </div>
      </section>

      {/* SUMMARY SECTION */}
      <section className="tools-summary">
        <h2 className="section-title">Summary</h2>
        <p>
          My software proficiency supports a blended professional environment—combining 
          research accuracy, effective communication, structured documentation, and 
          reliable data management. These tools play a central role in my work as a 
          Counseling Psychologist, Lecturer, and Senior Probation Officer.
        </p>
      </section>

    </div>
  );
}
