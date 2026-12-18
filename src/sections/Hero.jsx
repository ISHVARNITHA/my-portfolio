function Hero() {

    return (
        <section id="home" className="hero">
            <div className="hero-image">
                <img src="/images/Ishva_siva.png" alt="Ishvarnitha S - Software Developer" />
            </div>
            <div className="hero-content">
                <p className="hero-greeting">Hello, I'm</p>
                <h1>Ishvarnitha Sivaraj</h1>
                <h2>Software Developer</h2>
                <p className="hero-description">
                    I'm passionate about developing web applications and building practical software solutions using modern frontend and backend technologies.
                </p>
                <div className="hero-buttons">
                    <a href="/resume.pdf" download className="btn-primary">Download Resume</a>
                    <a href="#contact" className="btn-secondary">Get In Touch</a>
                </div>
            </div>
        </section>
    );

}

export default Hero;