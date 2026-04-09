import "../styles/features.css";

export default function Features() {
	return (
		<section id="features" className="features">
			<div className="features__header">
				<p className="features__tag">Features</p>
				<h2>Everything you need to stand out online</h2>
			</div>

			<div className="features__grid">
				<div className="features__card">
					<div className="features__icon"></div>
					<h3>Fast Performance</h3>
					<p>
						Optimized structure and clean code for a smooth, fast-loading
						experience across devices.
					</p>
				</div>

				<div className="features__card">
					<div className="features__icon"></div>
					<h3>Responsive Design</h3>
					<p>
						A layout that looks polished on desktop, tablet, and mobile screens.
					</p>
				</div>

				<div className="features__card">
					<div className="features__icon"></div>
					<h3>Modern UI</h3>
					<p>
						Clean visuals, strong typography, and a professional look that helps
						build trust.
					</p>
				</div>
			</div>
		</section>
	);
}
