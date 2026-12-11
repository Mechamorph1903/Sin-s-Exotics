import { supabase } from "./supabaseClient";

// Turns a value from image_urls into a usable link.
// Full URLs are used as they are; anything else is treated as a path in the "car pics" bucket.
export function carImageUrl(path) {
	if (!path) return null;
	if (/^https?:\/\//.test(path)) return path;
	return supabase.storage.from("car pics").getPublicUrl(path).data.publicUrl;
}
