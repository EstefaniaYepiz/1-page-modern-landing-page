import "../styles/navbar.css";

export default function Navbar() {
	return (
		<header className="navbar">
			<div className="navbar__container">
				<a href="#" className="navbar__logo">
					Landing<span>Studio</span>
				</a>

				<nav className="navbar__links">
					<a href="#features">Features</a>
					<a href="#about">About</a>
					<a href="#contact">Contact</a>
				</nav>

				<a href="#contact" className="navbar__button">
					Get Started
				</a>
			</div>
		</header>
	);
}
