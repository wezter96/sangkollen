import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from "@sangkollen/ui/components/card";
import { Input } from "@sangkollen/ui/components/input";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment, useMemo, useState } from "react";

import { AdSlot } from "@/components/ad-slot";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/")({
	component: HomeComponent,
});

function useBeds() {
	return useQuery({
		queryKey: ["beds"],
		queryFn: async () => {
			const { data, error } = await supabase
				.from("beds")
				.select("*")
				.order("brand", { ascending: true });
			if (error) throw error;
			return data;
		},
	});
}

function HomeComponent() {
	const { data: beds, isLoading, error } = useBeds();
	const [brandFilter, setBrandFilter] = useState("");
	const [maxPrice, setMaxPrice] = useState("");

	const filtered = useMemo(() => {
		if (!beds) return [];
		return beds.filter((bed) => {
			const matchesBrand = brandFilter
				? bed.brand.toLowerCase().includes(brandFilter.toLowerCase())
				: true;
			const matchesPrice = maxPrice
				? (bed.price_min_sek ?? 0) <= Number(maxPrice)
				: true;
			return matchesBrand && matchesPrice;
		});
	}, [beds, brandFilter, maxPrice]);

	return (
		<div className="container mx-auto max-w-4xl px-4 py-6">
			<h1 className="mb-1 font-medium text-2xl">Sängkollen</h1>
			<p className="mb-6 text-muted-foreground text-sm">
				Bäddar från alla märken och prisklasser, med recensioner från folk som
				köpt dem.
			</p>

			<div className="mb-6 grid grid-cols-2 gap-3">
				<Input
					placeholder="Filter by brand..."
					value={brandFilter}
					onChange={(e) => setBrandFilter(e.target.value)}
				/>
				<Input
					type="number"
					placeholder="Max price (SEK)"
					value={maxPrice}
					onChange={(e) => setMaxPrice(e.target.value)}
				/>
			</div>

			{isLoading && (
				<p className="text-muted-foreground text-sm">Loading beds...</p>
			)}
			{error && (
				<p className="text-destructive text-sm">
					Couldn't load beds. Check your Supabase env vars are set.
				</p>
			)}

			<div className="grid gap-3 sm:grid-cols-2">
				{filtered.map((bed, i) => (
					<Fragment key={bed.id}>
						<Link to="/beds/$bedId" params={{ bedId: bed.id }}>
							<Card>
								<CardHeader>
									<CardTitle>
										{bed.brand} {bed.model}
									</CardTitle>
								</CardHeader>
								<CardContent>
									<p className="text-muted-foreground text-xs">
										{bed.category ?? "—"}
										{bed.price_min_sek && bed.price_max_sek
											? ` · ${bed.price_min_sek}–${bed.price_max_sek} SEK`
											: ""}
									</p>
								</CardContent>
							</Card>
						</Link>
						{i === 3 && <AdSlot className="sm:col-span-2" />}
					</Fragment>
				))}
			</div>

			{!isLoading && filtered.length === 0 && (
				<p className="text-muted-foreground text-sm">
					No beds match your filters.
				</p>
			)}
		</div>
	);
}
