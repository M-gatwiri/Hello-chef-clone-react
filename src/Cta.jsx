import React from 'react'

function Cta() {
  return (
     <section className="cta">
        <div className="ctaBody">
          <div>
            <h3>Start eating better</h3>
            <p>
              <strong>Risk-free:</strong> Skip weeks or cancel anytime.
            </p>
            <p>
              <strong>100% satisfaction guarantee,</strong> or we make it right.
            </p>
            <button className="btn btnPrimary">Get cooking</button>
          </div>
          <img src="/images/family-food-together.webp" alt="Family eating together" />
        </div>
        <img src="/images/seeds-footer.90bdd06.png" alt="Decorative seeds" className="seeds" />
      </section>
  )
}

export default Cta