import { z } from "zod";

export const menuOptionQuerySchema = z.object({
    materialName: z.string().min(1, "materialName is required"),
});
