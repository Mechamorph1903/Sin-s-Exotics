import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../../src/lib/supabaseClient";
import { carImageUrl } from "../../src/lib/carImage";
import Loader from "../Loader/loader";
import "./CarPage.css";

const tagColours = {
	"Luxury":     { bg: "#C9A227", border: "#F5D76E" },
	"Rental":     { bg: "#2563EB", border: "#93C5FD" },
	"Photoshoot": { bg: "#16A34A", border: "#86EFAC" },
	"Chauffeur":  { bg: "#111111", border: "#C9A227" },
};

const CarDetails = () => {
	const {slug} = useParams();
	const [car, setCar] = useState(null);
	const [imgs, setImgs] = useState([]);
	const [notFound, setNotFound] = useState(false);
	const [preview, setPreview] = useState(null);
	const [formMode, setFormMode] = useState(null); // null = closed, "request" or "inquiry"
	const [imgsListed, setImgsListed] = useState(false); // photo list fetched?
	const [loadedCount, setLoadedCount] = useState(0);   // photos finished loading
	const markLoaded = () => setLoadedCount((c) => c + 1);


	useEffect(() => {
		const getCar = async () => {
			setNotFound(false);
			setImgsListed(false);
			setLoadedCount(0);
			const {data, error} = await supabase.from("Cars").select("*").eq("slug", slug).single();
			if (error) { console.error(error); setNotFound(true); return; }
			else setCar(data);
			const { data: files } = await supabase.storage
				.from("Car Pics")
				.list(data.slug, { sortBy: { column: "name", order: "asc" }
				 });

			setImgs(
			(files || [])
				.filter((f) => f.name !== ".emptyFolderPlaceholder")
				.map((f) =>
				supabase.storage.from("Car Pics")
					.getPublicUrl(`${data.slug}/${f.name}`).data.publicUrl
				)
			);
			setImgsListed(true);
		};
		getCar();

	}, [slug])

	if (notFound) return <p>Car not found. <Link to="/cars">Back to cars</Link></p>;
	if (!car) return <Loader/>;

	// keep the Loader up until every photo has loaded (or failed); 0 photos = done right away
	const photosDone = imgsListed && loadedCount >= imgs.length;

	const price = Number(car.price_per_day).toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

	return (
		<>
		{!photosDone && <Loader/>}
		{/* page still renders (hidden) underneath so the photos can load */}
		<div className={`container ${photosDone ? "" : "loading-hidden"}`}>
				{/* name */}
				<div className="header">
					<div>
						<Link to="/cars" className="back-link">← Back to cars</Link>
					</div>
					<h1>{car.manufacturer} {car.car_model}</h1>
				</div>
				
				<div className="carousel_and_tag">
					<div className="tags">
					{(car.tags || []).map((tag) => {
						const c = tagColours[tag] || { bg: "#555", border: "#999" };
						return (
							<span
							key={tag}
							className="tag"
							style={{ backgroundColor: c.bg, border: `2px solid ${c.border}`, color: "#fff" }}
							>
							{tag}
							</span>
						);
						})}
				</div>
				{/* carousel */}
				<div className="carousel">
					{imgs.map((src) => (
						<img key={src} src={src} alt="" onClick={() => setPreview(src)} onLoad={markLoaded} onError={markLoaded} />
					))}
				</div>

				{preview && (
					<div className="lightbox" onClick={() => setPreview(null)}>
						<img src={preview} alt="" />
					</div>
				)}
				</div>

				<div>{car.car_description}</div>
				{/* details */}
				<div id="price">
					<p>Rate: <span>{price}</span>/day</p>
				</div>
				<div className="action-btns">
					<button type="button" className="request-btn" onClick={() => setFormMode("request")}>Request this car</button>
					<button type="button" className="inquiry-btn" onClick={() => setFormMode("inquiry")}>Send an inquiry</button>
				</div>

				{formMode && (
				<div className="form_overlay" onClick={() => setFormMode(null)}>
				<div className="inquire_form" onClick={(e) => e.stopPropagation()}>
					<button type="button" className="close-btn" aria-label="Close" onClick={() => setFormMode(null)}>×</button>
					<h2>
						{formMode === "request" ? "Request" : "Ask about"} the {car.manufacturer} {car.car_model}
					</h2>
					<form action="">
						<label htmlFor="Name">Full Name:</label>
						<input type="text" name="Name" id="Name" required/>
						<label htmlFor="Email">Email:</label>
						<input type="email" name="Email" id="Email"/>
						<label htmlFor="Phone">Phone No:</label>
						<input type="tel" name="Phone" id="Phone"/>
						{formMode === "request" && (
						<div>
							<div className="date_label_pair">
								<label htmlFor="From">From:</label>
								<input type="datetime-local" name="From" id="From" />
							</div>

							<div className="date_label_pair">
								<label htmlFor="To">To:</label>
								<input type="datetime-local" name="To" id="To" />	
							</div>

						</div>
						)}
						<label htmlFor="Notes">{formMode === "request" ? "Additional Notes (optional):" : "Your question:"}</label>
						<textarea name="Notes" id="Notes"></textarea>
						<button type="submit">Send Inquiry</button>
					</form>
				</div>
				</div>
				)}
			
		</div>
		</>
	)
}

export default CarDetails
