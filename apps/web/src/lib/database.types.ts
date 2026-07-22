/**
 * Hand-written to match supabase/schema.sql. Once a real Supabase project
 * exists, regenerate with:
 *   bunx supabase gen types typescript --project-id <id> > src/lib/database.types.ts
 */
export interface Database {
	public: {
		Tables: {
			beds: {
				Row: {
					id: string;
					brand: string;
					model: string;
					category: string | null;
					sizes: string[] | null;
					price_min_sek: number | null;
					price_max_sek: number | null;
					image_url: string | null;
					created_at: string;
				};
				Insert: Partial<Database["public"]["Tables"]["beds"]["Row"]> & {
					brand: string;
					model: string;
				};
				Update: Partial<Database["public"]["Tables"]["beds"]["Row"]>;
				Relationships: [];
			};
			reviews: {
				Row: {
					id: string;
					bed_id: string;
					user_id: string;
					rating: number;
					body: string | null;
					retailer: string | null;
					price_paid_sek: number | null;
					created_at: string;
				};
				Insert: Partial<Database["public"]["Tables"]["reviews"]["Row"]> & {
					bed_id: string;
					user_id: string;
					rating: number;
				};
				Update: Partial<Database["public"]["Tables"]["reviews"]["Row"]>;
				Relationships: [
					{
						foreignKeyName: "reviews_bed_id_fkey";
						columns: ["bed_id"];
						isOneToOne: false;
						referencedRelation: "beds";
						referencedColumns: ["id"];
					},
				];
			};
		};
		Views: Record<string, never>;
		Functions: Record<string, never>;
		Enums: Record<string, never>;
		CompositeTypes: Record<string, never>;
	};
}
