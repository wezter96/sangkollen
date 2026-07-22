import { Button } from "@sangkollen/ui/components/button";
import { Input } from "@sangkollen/ui/components/input";
import { Label } from "@sangkollen/ui/components/label";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/use-auth";

export const Route = createFileRoute("/login")({
	component: LoginComponent,
});

function LoginComponent() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [sending, setSending] = useState(false);

	if (user) {
		navigate({ to: "/" });
		return null;
	}

	async function sendMagicLink(e: React.FormEvent) {
		e.preventDefault();
		setSending(true);
		const { error } = await supabase.auth.signInWithOtp({
			email,
			options: { emailRedirectTo: window.location.origin },
		});
		setSending(false);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success("Check your email for a login link.");
	}

	async function signInWithGoogle() {
		await supabase.auth.signInWithOAuth({
			provider: "google",
			options: { redirectTo: window.location.origin },
		});
	}

	return (
		<div className="container mx-auto max-w-sm px-4 py-8">
			<h1 className="mb-6 font-medium text-lg">Log in</h1>

			<form onSubmit={sendMagicLink} className="grid gap-3">
				<Label htmlFor="email">Email</Label>
				<Input
					id="email"
					type="email"
					required
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					placeholder="you@example.com"
				/>
				<Button type="submit" disabled={sending}>
					{sending ? "Sending..." : "Send magic link"}
				</Button>
			</form>

			<div className="my-4 text-center text-muted-foreground text-xs">or</div>

			<Button variant="outline" className="w-full" onClick={signInWithGoogle}>
				Continue with Google
			</Button>
		</div>
	);
}
