import React from 'react';
import './CookiePolicyPage.css';

const CookiePolicyPage = () => {
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <h1>Cookie Policy</h1>
        <p>Last updated: December 30, 2024</p>
      </div>

      <div className="legal-content">
        <section>
          <h2>1. What Are Cookies</h2>
          <p>
            Cookies are small text files that are placed on your device when you visit our website. 
            They help us provide you with a better experience by remembering your preferences and 
            understanding how you use our service.
          </p>
        </section>

        <section>
          <h2>2. Types of Cookies We Use</h2>
          <div className="cookie-types">
            <div className="cookie-type">
              <h3>Essential Cookies</h3>
              <p>
                These cookies are necessary for the website to function properly. They enable core 
                functionality such as security, network management, and accessibility.
              </p>
            </div>
            <div className="cookie-type">
              <h3>Performance Cookies</h3>
              <p>
                These cookies help us understand how visitors interact with our website by collecting 
                and reporting information anonymously.
              </p>
            </div>
            <div className="cookie-type">
              <h3>Functionality Cookies</h3>
              <p>
                These cookies allow the website to remember choices you make and provide enhanced, 
                personalized features.
              </p>
            </div>
            <div className="cookie-type">
              <h3>Targeting Cookies</h3>
              <p>
                These cookies may be set through our site by our advertising partners to build a 
                profile of your interests.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2>3. Managing Cookies</h2>
          <p>
            You can control and manage cookies in various ways. Please keep in mind that removing or 
            blocking cookies can impact your user experience and parts of our website may no longer 
            be fully accessible.
          </p>
          <p>
            Most browsers allow you to refuse or accept cookies. You can also delete cookies that 
            have already been set. Check your browser's help section for instructions.
          </p>
        </section>

        <section>
          <h2>4. Third-Party Cookies</h2>
          <p>
            In addition to our own cookies, we may also use various third-party cookies to report 
            usage statistics and deliver advertisements.
          </p>
        </section>
      </div>
    </div>
  );
};

export default CookiePolicyPage;

