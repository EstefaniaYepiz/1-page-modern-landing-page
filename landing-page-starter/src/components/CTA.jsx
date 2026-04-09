import "../styles/cta.css";

export default function CTA() {
	return (
		<section id="contact" className="cta">
			<div className="cta__container">
				<p className="cta__tag">Get Started</p>
				<h2>Ready for a landing page that looks modern and converts?</h2>
				<p className="cta__text">
					This starter project is perfect for businesses, creators, and personal
					brands that want a clean one-page website with a strong visual
					presence.
				</p>

				<div className="cta__actions">
					<a href="#" className="cta__button cta__button--primary">
						Start Your Project
					</a>
					<a
						href="https://www.estefaniayepiz.dev/"
						target="_blank"
						className="cta__button cta__button--secondary"
					>
						View More Work
					</a>
				</div>
			</div>
		</section>
	);
}
