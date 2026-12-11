import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"

function Home(){
	return(
		<div>
			<div className="intro">
				<h1>Welcome to Sin's Exotics Car Rentals</h1>
				<p>
					Experience elite service with a fleet that spans from high-end economy to world-class exotics.
					Also featuring Luxury Chauffeur Services and seamless delivery, we provide the perfect ride for every occasion.
				</p>

				<div className="rules-link">
					<Link to="/rules" target="_blank" rel="noopener noreferrer">View our rental rules</Link>
				</div>

				{/* Reviews section goes here later */}

				<div className="cars">
					<h1>Our Most Popular Options</h1>
					<div className="pics">
						{/* These are going to be links */}
					<img src="/src/assets/gwag1.png" alt="" className="car-pics" />
					<img src="/src/assets/25m11.png" alt="" className="car-pics" />
					<img src="/src/assets/urusperformante1.png" alt="" className="car-pics" />
					</div>
					<Link to="/cars">Check out our Full Collection!</Link>
				</div>

				<div className="footer">
					<p>@AnorueJr</p>
				</div>
			</div>
		</div>
	)
}

export default Home;