import React from 'react';
import './TermsPage.css';

const TermsPage = () => {
  return (
    <div className="legal-page">
      <div className="legal-hero">
        <h1>Terms of Service</h1>
        <p>Last updated: December 30, 2024</p>
      </div>

      <div className="legal-content">
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using Moviflex, you accept and agree to be bound by the terms 
            and provision of this agreement. If you do not agree to abide by the above, 
            please do not use this service.
          </p>
        </section>

        <section>
          <h2>2. Use License</h2>
          <p>
            Permission is granted to temporarily access the materials on Moviflex's website 
            for personal, non-commercial transitory viewing only. This is the grant of a license, 
            not a transfer of title, and under this license you may not:
          </p>
          <ul>
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose or for any public display</li>
            <li>Attempt to reverse engineer any software contained on Moviflex's website</li>
            <li>Remove any copyright or other proprietary notations from the materials</li>
          </ul>
        </section>

        <section>
          <h2>3. Subscription and Payment</h2>
          <p>
            Moviflex offers various subscription plans. By subscribing, you agree to pay the 
            subscription fees as specified. Subscriptions automatically renew unless cancelled. 
            You may cancel your subscription at any time.
          </p>
        </section>

        <section>
          <h2>4. User Accounts</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account and password. 
            You agree to accept responsibility for all activities that occur under your account.
          </p>
        </section>

        <section>
          <h2>5. Content Usage</h2>
          <p>
            All content on Moviflex is protected by copyright and other intellectual property laws. 
            You may not download, copy, or distribute any content without explicit permission.
          </p>
        </section>

        <section>
          <h2>6. Limitation of Liability</h2>
          <p>
            In no event shall Moviflex or its suppliers be liable for any damages arising out 
            of the use or inability to use the materials on Moviflex's website.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsPage;

