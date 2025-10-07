import { describe, it, expect } from "vitest";
import { parseRamenApi } from "@/features/ramen/service/parse-api";
import { createOption } from "@/utils/option";
import { RamenAPIRes } from "@/features/ramen/model/model-res";

const sampleApi: RamenAPIRes = {
  shops: [
    {
      id: "yoshimuraya",
      name: "吉村家",
      photos: [
        {
          name: "yoshimuraya-001.jpg",
          width: 1200,
          height: 900,
          authorId: "yusukebe",
          url: "https://ramen-api.dev/images/yoshimuraya/yoshimuraya-001.jpg",
        },
      ],
    },
    {
      id: "noimage",
      name: "イメージなし店",
      photos: [],
    },
    {
      id: "emptyname",
      name: "",
      photos: [
        {
          name: "foo.jpg",
          width: 1200,
          height: 900,
          authorId: "a",
          url: "https://ramen-api.dev/images/foo.jpg",
        },
      ],
    },
  ],
  totalCount: 3,
  pageInfo: {
    nextPage: 2,
    prevPage: null,
    lastPage: 1,
    perPage: 10,
    currentPage: 1,
  },
};

describe("parseRamenApi", () => {
  it("shops を RamenAPIView に変換し、最初の photo.url を image に使う", () => {
    const result = parseRamenApi(sampleApi);

    expect(result.length).toBe(2); // empty name のエントリは除外される

    const first = result[0];
    expect(first.id).toBe("yoshimuraya");
    expect(first.name).toBe("吉村家");
    expect(first.image).toEqual(
      createOption.some(
        "https://ramen-api.dev/images/yoshimuraya/yoshimuraya-001.jpg"
      )
    );

    const noImage = result.find((r) => r.id === "noimage");
    expect(noImage).toBeDefined();
    if (noImage) {
      expect(noImage.image).toEqual(createOption.none());
    }
  });
});
