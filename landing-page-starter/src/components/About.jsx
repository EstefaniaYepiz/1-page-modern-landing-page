import "../styles/about.css";

export default function About() {
	return (
		<section id="about" className="about">
			<div className="about__container">
				<div className="about__text">
					<p className="about__tag">About</p>
					<h2>A simple page with a strong first impression</h2>
					<p className="about__description">
						This landing page is designed for individuals, creators, and small
						businesses who need a clean and modern online presence. It focuses
						on clear messaging, responsive design, and a polished layout that
						helps turn visitors into clients.
					</p>
					<p className="about__description">
						Built with performance and simplicity in mind, it’s a great example
						of how a minimal one-page site can still feel professional,
						engaging, and visually strong.
					</p>
				</div>

				<div className="about__panel">
					<div className="about__box">
						<h3>Clean Layout</h3>
						<p>
							Structured sections that keep content easy to scan and understand.
						</p>
					</div>

					<div className="about__box">
						<h3>Responsive Build</h3>
						<p>
							Designed to adapt smoothly across desktop, tablet, and mobile.
						</p>
					</div>

					<div className="about__box">
						<h3>Professional Feel</h3>
						<p>A polished style that helps brands look credible and modern.</p>
					</div>
				</div>
			</div>
		</section>
	);
}
