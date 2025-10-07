import { describe, it, expect, vi, beforeEach, Mock } from "vitest";
import { createOption } from "@/utils/option";
import { appConfig } from "@/shared/config/config";
import { getShops } from "@/features/ramen/service/get-shops";
import { RESULT_NG, RESULT_OK } from "@/utils/result";

(global as any).fetch = vi.fn();
const mockFetch = (global as any).fetch as Mock;

describe("getShops", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("apiUrl 未設定 の場合はエラーを返す", async () => {
    vi.spyOn(appConfig, "ramenApi", "get").mockReturnValue(createOption.none());

    const result = await getShops();

    expect(result.kind).toBe(RESULT_NG);
    if (result.kind === RESULT_OK) return;
    expect(result.err.status).toBe(4040);
  });

  it("fetch が error を返した場合は適切な HttpError を返す", async () => {
    vi.spyOn(appConfig, "ramenApi", "get").mockReturnValue(
      createOption.some("https://mock")
    );

    mockFetch.mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ message: "err" }),
    });

    const result = await getShops();

    expect(result.kind).toBe(RESULT_NG);
    if (result.kind === RESULT_OK) return;
    expect(result.err.status).toBe(5001);
  });

  it("正常なレスポンスを返す場合は parsed を返す", async () => {
    vi.spyOn(appConfig, "ramenApi", "get").mockReturnValue(
      createOption.some("https://mock")
    );

    const mockBody = {
      shops: [
        {
          id: "a",
          name: "A",
          photos: [
            {
              name: "a.jpg",
              width: 10,
              height: 10,
              authorId: "x",
              url: "https://ramen-api.dev/images/a.jpg",
            },
          ],
        },
      ],
      totalCount: 1,
      pageInfo: {
        nextPage: null,
        prevPage: null,
        lastPage: 1,
        perPage: 10,
        currentPage: 1,
      },
    };

    mockFetch.mockResolvedValue({ ok: true, json: async () => mockBody });

    const result = await getShops();

    expect(result.kind).toBe(RESULT_OK);
    if (result.kind === RESULT_NG) return;
    expect(result.value.length).toBe(1);
    expect(result.value[0].name).toBe("A");
  });
});
