import React from 'react'

function Split() {
  return (
     <section className="section split">
        <img src="/images/how-it-works.webp" alt="How Hello Chef works" />
        <div>
          <h3>How it works</h3>
          <p>
            We deliver fresh, pre-portioned ingredients and easy recipes so you can cook better meals at
            home with less effort.
          </p>
          <ul className="steps">
            <li>Select your preferences</li>
            <li>Pick your recipes</li>
            <li>Receive ingredients and cook</li>
          </ul>
          <button className="btn btnPrimary">Start eating better</button>
        </div>
      </section>
  )
}

export default Split
