import { Button } from "@sangkollen/ui/components/button";
import { Input } from "@sangkollen/ui/components/input";
import { Label } from "@sangkollen/ui/components/label";
import { Textarea } from "@sangkollen/ui/components/textarea";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/use-auth";

export const Route = createFileRoute("/beds/$bedId/review")({
	component: ReviewFormComponent,
});

function ReviewFormComponent() {
	const { bedId } = Route.useParams();
	const { user, loading } = useAuth();
	const navigate = useNavigate();
	const queryClient = useQueryClient();

	const [rating, setRating] = useState("5");
	const [body, setBody] = useState("");
	const [retailer, setRetailer] = useState("");
	const [pricePaid, setPricePaid] = useState("");
	const [submitting, setSubmitting] = useState(false);

	if (loading) return null;

	if (!user) {
		return (
			<div className="container mx-auto max-w-md px-4 py-8">
				<p className="mb-4 text-sm">You need to log in to leave a review.</p>
				<Button render={<Link to="/login" />}>Log in</Button>
			</div>
		);
	}

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (!user) return;
		setSubmitting(true);
		const { error } = await supabase.from("reviews").insert({
			bed_id: bedId,
			user_id: user.id,
			rating: Number(rating),
			body: body || null,
			retailer: retailer || null,
			price_paid_sek: pricePaid ? Number(pricePaid) : null,
		});
		setSubmitting(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Review posted, thanks!");
		queryClient.invalidateQueries({ queryKey: ["reviews", bedId] });
		navigate({ to: "/beds/$bedId", params: { bedId } });
	}

	return (
		<div className="container mx-auto max-w-md px-4 py-8">
			<h1 className="mb-6 font-medium text-lg">Leave a review</h1>
			<form onSubmit={handleSubmit} className="grid gap-3">
				<Label htmlFor="rating">Rating (1-5)</Label>
				<Input
					id="rating"
					type="number"
					min={1}
					max={5}
					required
					value={rating}
					onChange={(e) => setRating(e.target.value)}
				/>

				<Label htmlFor="body">Review</Label>
				<Textarea
					id="body"
					value={body}
					onChange={(e) => setBody(e.target.value)}
				/>

				<Label htmlFor="retailer">Where did you buy it?</Label>
				<Input
					id="retailer"
					value={retailer}
					onChange={(e) => setRetailer(e.target.value)}
				/>

				<Label htmlFor="pricePaid">Price paid (SEK)</Label>
				<Input
					id="pricePaid"
					type="number"
					value={pricePaid}
					onChange={(e) => setPricePaid(e.target.value)}
				/>

				<Button type="submit" disabled={submitting}>
					{submitting ? "Posting..." : "Post review"}
				</Button>
			</form>
		</div>
	);
}
