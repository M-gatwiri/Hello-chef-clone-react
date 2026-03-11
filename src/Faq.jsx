import React from 'react'

function Faq() {
    const faqs = [
  "What do I receive in a meal kit?",
  "How do I choose the right box for my dietary needs?",
  "How is Hello Chef different?",
  "Is this a subscription service?",
  "How much does Hello Chef cost?",
];
  return (
    <section className="section faq">
        <h3>Your questions answered</h3>
        <div className="faqList">
          {faqs.map((question) => (
            <p key={question} className="faqItem">
              {question}
            </p>
          ))}
        </div>
      </section>
  )
}

export default Faq