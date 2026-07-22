import { Button } from "@sangkollen/ui/components/button";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@sangkollen/ui/components/card";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";

import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/beds/$bedId")({
	component: BedDetailComponent,
});

function useBed(bedId: string) {
	return useQuery({
		queryKey: ["beds", bedId],
		queryFn: async () => {
			const { data, error } = await supabase
				.from("beds")
				.select("*")
				.eq("id", bedId)
				.single();
			if (error) throw error;
			return data;
		},
	});
}

function useReviews(bedId: string) {
	return useQuery({
		queryKey: ["reviews", bedId],
		queryFn: async () => {
			const { data, error } = await supabase
				.from("reviews")
				.select("*")
				.eq("bed_id", bedId)
				.order("created_at", { ascending: false });
			if (error) throw error;
			return data;
		},
	});
}

function BedDetailComponent() {
	const { bedId } = Route.useParams();
	const { data: bed, isLoading: bedLoading } = useBed(bedId);
	const { data: reviews, isLoading: reviewsLoading } = useReviews(bedId);

	const avgRating =
		reviews && reviews.length > 0
			? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
			: null;

	if (bedLoading) {
		return (
			<p className="container mx-auto max-w-2xl px-4 py-6 text-muted-foreground text-sm">
				Loading...
			</p>
		);
	}

	if (!bed) {
		return (
			<p className="container mx-auto max-w-2xl px-4 py-6 text-sm">
				Bed not found.
			</p>
		);
	}

	return (
		<div className="container mx-auto max-w-2xl px-4 py-6">
			<h1 className="font-medium text-2xl">
				{bed.brand} {bed.model}
			</h1>
			<p className="mb-4 text-muted-foreground text-sm">
				{bed.category ?? "—"}
				{bed.price_min_sek && bed.price_max_sek
					? ` · ${bed.price_min_sek}–${bed.price_max_sek} SEK`
					: ""}
				{bed.sizes && bed.sizes.length > 0 ? ` · ${bed.sizes.join(", ")}` : ""}
			</p>

			{avgRating !== null && (
				<p className="mb-4 text-sm">
					Average rating: <strong>{avgRating.toFixed(1)} / 5</strong> (
					{reviews?.length} reviews)
				</p>
			)}

			<Button
				className="mb-6"
				render={<Link to="/beds/$bedId/review" params={{ bedId }} />}
			>
				Leave a review
			</Button>

			<h2 className="mb-2 font-medium text-lg">Reviews</h2>
			{reviewsLoading && (
				<p className="text-muted-foreground text-sm">Loading reviews...</p>
			)}
			{!reviewsLoading && reviews?.length === 0 && (
				<p className="text-muted-foreground text-sm">
					No reviews yet. Be the first!
				</p>
			)}
			<div className="grid gap-3">
				{reviews?.map((review) => (
					<Card key={review.id}>
						<CardHeader>
							<CardTitle>{review.rating} / 5</CardTitle>
						</CardHeader>
						<CardContent>
							{review.body && <p className="mb-2 text-sm">{review.body}</p>}
							<p className="text-muted-foreground text-xs">
								{review.retailer ? `Bought at ${review.retailer}` : ""}
								{review.price_paid_sek
									? ` · Paid ${review.price_paid_sek} SEK`
									: ""}
							</p>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
