import React from 'react'

function Testimonials() {
  return (
    <section className="section testimonials">
        <h3>6 million+ meals served</h3>
        <p className="subText">4.8 rating from happy customers and counting.</p>
        <div className="testimonialGrid">
          <article className="quote quoteAccent">
            <h4>What customers say</h4>
            <p>
              Customers love the convenience, quality ingredients, and easy-to-follow recipes that fit
              real schedules.
            </p>
          </article>
          <article className="quote">
            <h4>Jan</h4>
            <p>Fantastic choice, good value, and portions that actually satisfy.</p>
          </article>
          <article className="quote">
            <h4>Rijaz</h4>
            <p>I can finally try new dishes without buying too many one-off ingredients.</p>
          </article>
          <article className="quote">
            <h4>Ayesha</h4>
            <p>Easy, fun, healthy.</p>
          </article>
        </div>
      </section>
  )
}

export default Testimonials