// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { assertTrustedUrl } from "./configuration/allowedHosts.js";
import { MarketingClient, RecommendationClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { MarketingAndPromotionsConfiguration } from "./configuration/marketingAndPromotionsConfiguration.js";

const DEFAULT_CONFIG: Required<MarketingAndPromotionsConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  marketingBaseUrl: "https://api.ebay.com/sell/marketing/v1",
  recommendationBaseUrl: "https://api.ebay.com/sell/recommendation/v1",
};

/** Main facade for the Marketing and Promotions SDK. */
export class MarketingAndPromotionsClient {
  readonly marketing: MarketingClient;
  readonly recommendation: RecommendationClient;

  constructor(config?: MarketingAndPromotionsConfiguration) {
    const { accessToken: providedToken, ...configWithoutToken } = config ?? {};
    const merged: Required<MarketingAndPromotionsConfiguration> = {
      ...DEFAULT_CONFIG,
      ...configWithoutToken,
    };
    Object.defineProperty(merged, "accessToken", {
      value: providedToken ?? "",
      enumerable: false,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(merged, "toJSON", {
      enumerable: false,
      value: () => {
        const safe: Record<string, unknown> = {};
        for (const key of Object.keys(merged)) {
          if (key !== "accessToken") {
            safe[key] = merged[key as keyof typeof merged];
          }
        }
        return safe;
      },
    });
    assertTrustedUrl(merged.marketingBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.recommendationBaseUrl, merged.allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.marketing = new MarketingClient(merged, auth);
    this.recommendation = new RecommendationClient(merged, auth);
  }
}
