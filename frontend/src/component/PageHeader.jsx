import React from "react";
import "./PageHeader.css";

export default function PageHeader({ title, breadcrumb }) {
  return (
    <section className="page-header">
      <div className="page-header-container">

        
        <div className="page-header-content">
          <h1>{title}</h1>
          <p>
            Home {breadcrumb && <> | {breadcrumb}</>}
          </p>
        </div>


        <div className="page-header-image">
          <img 
            src="/images/br-5.jpg" 
            alt="Header Background"
          />
        </div>

      </div>
    </section>
  );
}
