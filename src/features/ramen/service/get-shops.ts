import { appConfig } from "@/shared/config/config";
import { Option, OPTION_NONE } from "@/utils/option";
import { RamenAPIScheme } from "@/features/ramen/model/model-res";
import { createResult, Result } from "@/utils/result";
import { RamenAPIView } from "@/features/ramen/model/model-view";
import { createHttpError } from "@/utils/error/http";
import { createHttpScheme } from "@/utils/error/http-scheme";
import { parseRamenApi } from "./parse-api";

export async function getShops(
  cache?: RequestCache
): Promise<Result<Array<RamenAPIView>, any>> {
  const httpErrorScheme = createHttpScheme();
  const createError = createHttpError();

  const url: Option<string> = appConfig.ramenApi;

  if (url.kind === OPTION_NONE) {
    return createResult.ng(createError.notFoundAPIUrl());
  }

  const res = await fetch(url.value, {
    cache,
  });

  if (!res.ok) {
    const status = res.status;

    switch (status) {
      case httpErrorScheme.httpErrorStatusResponse.notFound:
        return createResult.ng(createError.returnNotFoundAPIUrl());
      case httpErrorScheme.httpErrorStatusResponse.forbidden:
        return createResult.ng(createError.returnNoPermission());
      case httpErrorScheme.httpErrorStatusResponse.badRequest:
        return createResult.ng(createError.returnBadRequest());
      case httpErrorScheme.httpErrorStatusResponse.internalServerError:
        return createResult.ng(createError.returnInternalServerError());
      default:
        return createResult.ng(createError.unknownError());
    }
  }

  const resValue = await res.json();

  const judgeType = RamenAPIScheme.safeParse(resValue);

  if (judgeType.error !== undefined) {
    return createResult.ng(createError.schemeError());
  }

  const okValue = judgeType.data;

  const parsed = parseRamenApi(okValue);

  return createResult.ok(parsed);
}
