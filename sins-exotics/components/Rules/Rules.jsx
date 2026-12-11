import React, { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { supabase } from "../../src/lib/supabaseClient";
import Loader from "../Loader/loader";
import "./Rules.css";

function Rules(){
	const [rules, setRules] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		supabase.from("rules").select("*").order("sort_order")
			.then(({ data, error }) => {
				if (error) console.error("Rules fetch error:", error);
				else setRules(data || []);
				setLoading(false);
			});
	}, []);

	return(
		<div className="rules">
			{loading && <Loader/>}
			<h1>Rules</h1>
			<div className="rule-cards">
				{rules.map((r, i) => (
					<div className={`card${i + 1}`} key={r.id}>
						<h3>Rule #{i + 1}</h3>
						<div className="rule-text">
							<div className="rule-heading">
								<strong>{r.rule}</strong>
							</div>
							<hr />
							<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(r.explanation) }} />
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default Rules;
