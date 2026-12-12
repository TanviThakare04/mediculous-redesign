import React, { useState } from "react";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is GST?",
      answer:
        "GST (Goods and Services Tax) is an indirect tax applied to the supply of goods and services in India.",
    },
    {
      question: "How do I calculate GST on a service?",
      answer:
        "Enter the service amount, select the applicable GST rate and choose Add GST. The calculator will show the GST amount and total amount.",
    },
    {
      question: "What is the difference between CGST and SGST?",
      answer:
        "For an intra-state transaction, GST is generally divided equally into CGST (Central GST) and SGST (State GST).",
    },
    {
      question: "Can I extract GST from an inclusive amount?",
      answer:
        "Yes. Select Extract GST, enter the amount that already includes GST and the calculator will separate the base amount and GST.",
    },
  ];

  return (
    <section className="faq-section">
      <div className="faq-heading">
        <span className="hero-label">GOT QUESTIONS?</span>
        <h2>Frequently asked questions</h2>
        <p>Quick answers to help you understand GST calculations.</p>
      </div>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <button
              className="faq-question"
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
              aria-expanded={openIndex === index}
            >
              {faq.question}
              <span>{openIndex === index ? "−" : "+"}</span>
            </button>

            {openIndex === index && (
              <p className="faq-answer">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;