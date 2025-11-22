import React from 'react';

export const Privacy: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p className="lead">Last updated: October 26, 2023</p>
      
      <p>
        At PixelPerfect Pro, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your information when you use our service.
      </p>

      <h3>1. Information We Collect</h3>
      <p>
        We collect images that you upload solely for the purpose of processing them through our AI restoration tools. We may also collect anonymous usage data (analytics) to improve our website performance.
      </p>

      <h3>2. How We Use Your Images</h3>
      <p>
        Your uploaded images are processed by our AI engine to perform restoration or colorization. They are temporarily stored in memory during processing and are immediately discarded after the result is generated. We do not use your photos to train our models without your explicit consent.
      </p>

      <h3>3. Data Security</h3>
      <p>
        We implement industry-standard security measures to protect your data during transmission and processing. All file transfers are encrypted via SSL/TLS.
      </p>

      <h3>4. Third-Party Services</h3>
      <p>
        We use the Google Gemini API for image processing. By using our tool, you acknowledge that your image data is sent to Google for processing in accordance with Google's Cloud Data Processing Addendum.
      </p>

      <h3>5. Contact Us</h3>
      <p>
        If you have any questions about this Privacy Policy, please contact us at privacy@pixelperfectpro.com.
      </p>
    </div>
  );
};