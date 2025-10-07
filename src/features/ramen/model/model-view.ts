import { Option } from "@/utils/option";

export interface RamenAPIView {
  id: string;
  name: string;
  address: Option<string>;
  tel: Option<string>;
  website: Option<string>;
  image: Option<string>;
  prefecture: Option<string>;
}
