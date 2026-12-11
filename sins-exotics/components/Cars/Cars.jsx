import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from '../../src/lib/supabaseClient';
import { carImageUrl } from '../../src/lib/carImage';
import carImg from '../../src/assets/25m11.png';
import './Cars.css';
import Loader from "../Loader/loader";



function Cars(){
	const [vehicles, setVehicles] = useState([]);
	const [loading, setLoading] = useState(true);

	const getData = async () => {
		setLoading(true);
		try {
			const { data, error } = await supabase.from("Cars").select('*');
			if(error) throw error;
			setVehicles(data || []);
		} catch (error) {
			console.error('Fetch error:', error);
		} finally{
			setLoading(false);
		}
		};

	useEffect(() => {
		getData();
		
	}, [])

	
	
	return(
		<div className="cars-root">
			{loading && <Loader/>}

			<div className="search_bar">

			</div>
			<h1>Available</h1>

			<div className="carDisplay">
				{vehicles.map((car) => (
					<Link className="carLinks" key={car.car_id} to={`/cars/${car.slug}`}>
					<div className="carCard">
						<div className="carImgWrap">
							<img src={carImageUrl(car.image_urls?.[0]) || carImg} alt={car.car_model} />
						</div>
						<div className="carInfo">
							<p className="carMake">{car.manufacturer}</p>
							<p className="carModel">{car.car_model}</p>
							{car.tags?.length > 0 && (
								<div className="carTags">
									{car.tags.map((tag) => <span key={tag} className="carTag">{tag}</span>)}
								</div>
							)}
							{car.price_per_day != null && (
								<p className="carPrice">
									{Number(car.price_per_day).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
									<span> / day</span>
								</p>
							)}
						</div>
					</div>
					</Link>
				))}
				
			</div>
		</div>
	)
}

export default Cars;