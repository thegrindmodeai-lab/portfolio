"use client";

import { Mail, Phone, MapPin, Linkedin, MessageCircle } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="card">

      {/* PAGE HEADER */}
      <div className="page-header">
        <h1 className="page-title">Contact Me</h1>
        <div className="page-underline"></div>
      </div>

      {/* INTRO */}
      <p style={{ marginBottom: "20px", lineHeight: "1.7", color: "#475569" }}>
        I welcome professional inquiries related to teaching, research collaboration, 
        mental health programs, consultancy, and academic partnerships. You can reach me 
        through the channels below.
      </p>

      {/* CONTACT GRID */}
      <div className="contact-grid">

        {/* EMAIL */}
        <div className="contact-item">
          <Mail size={22} className="contact-icon" />
          <div>
            <strong>Email</strong>
            <p>
              <a
                href="mailto:pabenyo@gmail.com"
                style={{ color: "#2b6fb8", textDecoration: "none" }}
              >
                pabenyo@gmail.com
              </a>
            </p>
          </div>
        </div>

        {/* PHONE CALL */}
        <div className="contact-item">
          <Phone size={22} className="contact-icon" />
          <div>
            <strong>Phone</strong>
            <p>
              <a
                href="tel:+254743801688"
                style={{ color: "#2b6fb8", textDecoration: "none" }}
              >
                +254 743 801 688
              </a>
              <br />
              <a
                href="tel:+254701616144"
                style={{ color: "#2b6fb8", textDecoration: "none" }}
              >
                +254 701 616 144
              </a>
            </p>
          </div>
        </div>

        {/* WHATSAPP */}
        <div className="contact-item">
          <MessageCircle size={22} className="contact-icon" />
          <div>
            <strong>WhatsApp</strong>
            <p>
              <a
                href="https://wa.me/254743801688"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2b6fb8", textDecoration: "none" }}
              >
                Click to Chat on WhatsApp
              </a>
            </p>
          </div>
        </div>

        {/* LOCATION */}
        <div className="contact-item">
          <MapPin size={22} className="contact-icon" />
          <div>
            <strong>Address</strong>
            <p>1748-01000, Kenya</p>
          </div>
        </div>

        {/* LINKEDIN */}
        <div className="contact-item">
          <Linkedin size={22} className="contact-icon" />
          <div>
            <strong>LinkedIn</strong>
            <p>
              <a
                href="https://www.linkedin.com/in/patricia-abenyo-a9a198139"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2b6fb8", textDecoration: "none" }}
              >
                View Profile →
              </a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
