function Hero () {
    return (
          <header className="hero">
        <nav className="nav">
          <h1 className="brand">hello chef</h1>
          <ul className="navLinks">
            <li>Our Plans</li>
            <li>Weekly Menu</li>
            <li>How It Works</li>
          </ul>
          <div className="navActions">
            <button className="btn btnGhost">Log in</button>
            <button className="btn btnPrimary">Choose Your Plan</button>
          </div>
        </nav>

        <section className="heroContent">
          <div>
            <p className="rating">4.8 rating | 432+ reviews</p>
            <h2>Eat better with Hello Chef</h2>
            <p className="subText">
              Discover delicious home-cooked meals without the hassle of shopping and planning.
            </p>
            <button className="btn btnPrimary">Start eating better</button>
            <p className="note">Risk-free: skip weeks or cancel anytime.</p>
          </div>
          <video
            src="/videos/homepage-video.0207df1.mp4"
            className="heroImage"
            autoPlay
            playsInline
            muted
            loop
          />
        </section>
      </header>
    )


}
export default Hero

