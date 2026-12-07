import { z } from "astro/zod";

export const mapsUrlSchema = z.object({
	url: z.string().url("Invalid URL format"),
});

export type MapsUrlInput = z.infer<typeof mapsUrlSchema>;
