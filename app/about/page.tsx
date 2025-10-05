"use client";

import React from "react";

function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-white">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>

      <section className="mb-6">
        <p className="mb-4">
          Ndloo is a global dating platform committed to creating meaningful
          connections across borders. Whether you&apos;re in Nigeria, the United
          States, Cameroon, or anywhere else in the world, our mission is to
          help you meet real people and build real relationships in a safe and
          personalized environment.
        </p>
        <p>
          We believe in transparency, safety, and user empowerment. From
          matching and messaging to live streaming and gifting, every feature is
          designed with your experience and trust in mind.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">
          Our Commitment to Privacy
        </h2>
        <p className="mb-4">
          At Ndloo, your privacy is a top priority. We collect only the
          information needed to provide you with the best experience, and we do
          so with your consent. Your personal data is never sold to advertisers,
          and we work with trusted service providers who are contractually bound
          to handle your data securely.
        </p>
        <p>
          We comply with data protection laws in every region we operate,
          including Nigeria’s NDPR, the U.S. state-level regulations, and
          privacy guidelines in Cameroon. Our policies are clear, and we provide
          tools to manage your data and preferences.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">Safety and Moderation</h2>
        <p className="mb-4">
          Ndloo uses both automated systems and human moderators to ensure that
          content on the platform remains respectful and appropriate. We are
          committed to maintaining a safe space for our users and actively work
          to prevent abuse, fraud, and violations of our community guidelines.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">
          Global Reach, Local Responsibility
        </h2>
        <p className="mb-4">
          While Ndloo serves users around the world, we are particularly proud
          of our strong roots in Nigeria and our growing communities in Cameroon
          and the United States. We adapt to the legal and cultural expectations
          of each region and continuously strive to meet international
          standards.
        </p>
      </section>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
        <p>
          We’re here to support you. If you have questions, concerns, or
          feedback about Ndloo, you can reach out to us through the support
          channels in the app. Your input helps us improve and grow.
        </p>
      </section>
    </div>
  );
}

export default AboutUs;
