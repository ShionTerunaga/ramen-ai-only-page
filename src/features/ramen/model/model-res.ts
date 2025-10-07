import z from "zod";

const PhotoScheme = z.object({
  name: z.string(),
  width: z.number(),
  height: z.number(),
  authorId: z.string(),
  url: z.string(),
});

const ShopScheme = z.object({
  id: z.string(),
  name: z.string(),
  photos: z.array(PhotoScheme),
});

const PageInfoScheme = z.object({
  nextPage: z.number().nullable(),
  prevPage: z.number().nullable(),
  lastPage: z.number(),
  perPage: z.number(),
  currentPage: z.number(),
});

export const RamenAPIScheme = z.object({
  shops: z.array(ShopScheme),
  totalCount: z.number(),
  pageInfo: PageInfoScheme,
});

export type RamenAPIRes = z.infer<typeof RamenAPIScheme>;
