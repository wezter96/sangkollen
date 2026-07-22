/**
 * Placeholder for a future ad network (e.g. AdSense). Renders nothing
 * functional yet, just reserves layout space so pages don't reflow once
 * ads are wired in.
 */
export function AdSlot({ className }: { className?: string }) {
	return (
		<div
			className={`flex min-h-24 items-center justify-center rounded-none border border-dashed text-muted-foreground text-xs ${className ?? ""}`}
		>
			Ad slot
		</div>
	);
}
