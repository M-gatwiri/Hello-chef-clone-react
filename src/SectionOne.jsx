import React from 'react'

function SectionOne() {
  const menuCards = [
  "/images/world-cuisines-desktop.webp",
  "/images/family-friendly-desktop.webp",
  "/images/quick-easy-desktop.webp",
  "/images/calorie-smart-desktop.webp",
];
  return (
     <section className="section">
        <h3>Our weekly menu</h3>
        <p className="subText">Quick, healthy, comforting, or adventurous. Choose what fits your week.</p>
        <div className="menuGrid">
          {menuCards.map((src) => (
            <img key={src} src={src} alt="Menu category" className="menuImage" />
          ))}
        </div>
      </section>
  )
}

export default SectionOne