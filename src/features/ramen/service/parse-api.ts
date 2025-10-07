import { RamenAPIRes } from "@/features/ramen/model/model-res";
import { RamenAPIView } from "@/features/ramen/model/model-view";
import { createOption } from "@/utils/option";

export function parseRamenApi(api: RamenAPIRes): Array<RamenAPIView> {
  const shops = api.shops ?? [];

  return shops
    .filter((item) => item.name && item.name !== "")
    .map((item) => {
      const id = item.id;

      const firstPhoto =
        item.photos && item.photos.length > 0 ? item.photos[0] : null;

      return {
        id: id,
        name: item.name,
        address: createOption.none(),
        tel: createOption.none(),
        website: createOption.none(),
        image:
          firstPhoto === null
            ? createOption.none()
            : createOption.some(firstPhoto.url),
        prefecture: createOption.none(),
      } as RamenAPIView;
    });
}
