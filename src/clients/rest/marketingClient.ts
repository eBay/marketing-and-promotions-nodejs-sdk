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

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { MarketingAndPromotionsConfiguration } from "../../configuration/marketingAndPromotionsConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/marketing/client/index.js";
import {
  bulkCreateAdsByInventoryReference,
  bulkCreateAdsByListingId,
  bulkDeleteAdsByInventoryReference,
  bulkDeleteAdsByListingId,
  bulkUpdateAdsBidByInventoryReference,
  bulkUpdateAdsBidByListingId,
  bulkUpdateAdsStatus,
  bulkUpdateAdsStatusByListingId,
  getAds,
  createAdByListingId,
  createAdsByInventoryReference,
  getAd,
  deleteAd,
  deleteAdsByInventoryReference,
  getAdsByInventoryReference,
  updateBid,
  getAdGroups,
  createAdGroup,
  getAdGroup,
  updateAdGroup,
  suggestBids,
  suggestKeywords,
  cloneCampaign,
  getCampaigns,
  createCampaign,
  getCampaign,
  deleteCampaign,
  endCampaign,
  findCampaignByAdReference,
  getCampaignByName,
  pauseCampaign,
  resumeCampaign,
  suggestBudget,
  suggestItems,
  suggestMaxCpc,
  updateAdRateStrategy,
  updateBiddingStrategy,
  updateCampaignBudget,
  updateCampaignIdentification,
  bulkCreateKeyword,
  bulkUpdateKeyword,
  getKeywords,
  createKeyword,
  getKeyword,
  updateKeyword,
  bulkCreateNegativeKeyword,
  bulkUpdateNegativeKeyword,
  getNegativeKeywords,
  createNegativeKeyword,
  getNegativeKeyword,
  updateNegativeKeyword,
  getReport,
  getReportMetadata,
  getReportMetadataForReportType,
  getReportTasks,
  createReportTask,
  getReportTask,
  deleteReportTask,
  createItemPriceMarkdownPromotion,
  getItemPriceMarkdownPromotion,
  updateItemPriceMarkdownPromotion,
  deleteItemPriceMarkdownPromotion,
  createItemPromotion,
  getItemPromotion,
  updateItemPromotion,
  deleteItemPromotion,
  getListingSet,
  getPromotions,
  pausePromotion,
  resumePromotion,
  getPromotionReports,
  getPromotionSummaryReport,
  getEmailCampaigns,
  createEmailCampaign,
  getEmailCampaign,
  updateEmailCampaign,
  deleteEmailCampaign,
  getAudiences,
  getEmailPreview,
  getEmailReport,
  upsertVideoAdsPreferences,
  bulkUpsertVideoAdsPreferences,
  getSellerPromotionalOffers,
  activatePromotion,
  type BulkCreateAdsByInventoryReferenceData,
  type BulkCreateAdsByListingIdData,
  type BulkDeleteAdsByInventoryReferenceData,
  type BulkDeleteAdsByListingIdData,
  type BulkUpdateAdsBidByInventoryReferenceData,
  type BulkUpdateAdsBidByListingIdData,
  type BulkUpdateAdsStatusData,
  type BulkUpdateAdsStatusByListingIdData,
  type GetAdsData,
  type CreateAdByListingIdData,
  type CreateAdsByInventoryReferenceData,
  type GetAdData,
  type DeleteAdData,
  type DeleteAdsByInventoryReferenceData,
  type GetAdsByInventoryReferenceData,
  type UpdateBidData,
  type GetAdGroupsData,
  type CreateAdGroupData,
  type GetAdGroupData,
  type UpdateAdGroupData,
  type SuggestBidsData,
  type SuggestKeywordsData,
  type CloneCampaignData,
  type GetCampaignsData,
  type CreateCampaignData,
  type GetCampaignData,
  type DeleteCampaignData,
  type EndCampaignData,
  type FindCampaignByAdReferenceData,
  type GetCampaignByNameData,
  type PauseCampaignData,
  type ResumeCampaignData,
  type SuggestBudgetData,
  type SuggestItemsData,
  type SuggestMaxCpcData,
  type UpdateAdRateStrategyData,
  type UpdateBiddingStrategyData,
  type UpdateCampaignBudgetData,
  type UpdateCampaignIdentificationData,
  type BulkCreateKeywordData,
  type BulkUpdateKeywordData,
  type GetKeywordsData,
  type CreateKeywordData,
  type GetKeywordData,
  type UpdateKeywordData,
  type BulkCreateNegativeKeywordData,
  type BulkUpdateNegativeKeywordData,
  type GetNegativeKeywordsData,
  type CreateNegativeKeywordData,
  type GetNegativeKeywordData,
  type UpdateNegativeKeywordData,
  type GetReportData,
  type GetReportMetadataData,
  type GetReportMetadataForReportTypeData,
  type GetReportTasksData,
  type CreateReportTaskData,
  type GetReportTaskData,
  type DeleteReportTaskData,
  type CreateItemPriceMarkdownPromotionData,
  type GetItemPriceMarkdownPromotionData,
  type UpdateItemPriceMarkdownPromotionData,
  type DeleteItemPriceMarkdownPromotionData,
  type CreateItemPromotionData,
  type GetItemPromotionData,
  type UpdateItemPromotionData,
  type DeleteItemPromotionData,
  type GetListingSetData,
  type GetPromotionsData,
  type PausePromotionData,
  type ResumePromotionData,
  type GetPromotionReportsData,
  type GetPromotionSummaryReportData,
  type GetEmailCampaignsData,
  type CreateEmailCampaignData,
  type GetEmailCampaignData,
  type UpdateEmailCampaignData,
  type DeleteEmailCampaignData,
  type GetAudiencesData,
  type GetEmailPreviewData,
  type GetEmailReportData,
  type UpsertVideoAdsPreferencesData,
  type BulkUpsertVideoAdsPreferencesData,
  type GetSellerPromotionalOffersData,
  type ActivatePromotionData,
} from "../../generated/marketing/index.js";

/** Typed marketing REST wrapper. One method per operationId over the generated hey-api client. */
export class MarketingClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: MarketingAndPromotionsConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.marketingBaseUrl ?? "https://api.ebay.com/sell/marketing/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async bulkCreateAdsByInventoryReference(
    campaignId: NonNullable<BulkCreateAdsByInventoryReferenceData["path"]>["campaign_id"],
    body: BulkCreateAdsByInventoryReferenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkCreateAdsByInventoryReference({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkCreateAdsByListingId(
    campaignId: NonNullable<BulkCreateAdsByListingIdData["path"]>["campaign_id"],
    body: BulkCreateAdsByListingIdData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkCreateAdsByListingId({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkDeleteAdsByInventoryReference(
    campaignId: NonNullable<BulkDeleteAdsByInventoryReferenceData["path"]>["campaign_id"],
    body: BulkDeleteAdsByInventoryReferenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkDeleteAdsByInventoryReference({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkDeleteAdsByListingId(
    campaignId: NonNullable<BulkDeleteAdsByListingIdData["path"]>["campaign_id"],
    body: BulkDeleteAdsByListingIdData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkDeleteAdsByListingId({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdateAdsBidByInventoryReference(
    campaignId: NonNullable<BulkUpdateAdsBidByInventoryReferenceData["path"]>["campaign_id"],
    body: BulkUpdateAdsBidByInventoryReferenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpdateAdsBidByInventoryReference({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdateAdsBidByListingId(
    campaignId: NonNullable<BulkUpdateAdsBidByListingIdData["path"]>["campaign_id"],
    body: BulkUpdateAdsBidByListingIdData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpdateAdsBidByListingId({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdateAdsStatus(
    campaignId: NonNullable<BulkUpdateAdsStatusData["path"]>["campaign_id"],
    body: BulkUpdateAdsStatusData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpdateAdsStatus({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdateAdsStatusByListingId(
    campaignId: NonNullable<BulkUpdateAdsStatusByListingIdData["path"]>["campaign_id"],
    body: BulkUpdateAdsStatusByListingIdData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpdateAdsStatusByListingId({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getAds(
    campaignId: NonNullable<GetAdsData["path"]>["campaign_id"],
    query?: GetAdsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAds({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createAdByListingId(
    campaignId: NonNullable<CreateAdByListingIdData["path"]>["campaign_id"],
    body: CreateAdByListingIdData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createAdByListingId({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async createAdsByInventoryReference(
    campaignId: NonNullable<CreateAdsByInventoryReferenceData["path"]>["campaign_id"],
    body: CreateAdsByInventoryReferenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createAdsByInventoryReference({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getAd(
    adId: NonNullable<GetAdData["path"]>["ad_id"],
    campaignId: NonNullable<GetAdData["path"]>["campaign_id"],
    query?: GetAdData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAd({
        client: this.client,
        throwOnError: true,
        path: { ad_id: adId, campaign_id: campaignId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async deleteAd(
    adId: NonNullable<DeleteAdData["path"]>["ad_id"],
    campaignId: NonNullable<DeleteAdData["path"]>["campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteAd({
        client: this.client,
        throwOnError: true,
        path: { ad_id: adId, campaign_id: campaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async deleteAdsByInventoryReference(
    campaignId: NonNullable<DeleteAdsByInventoryReferenceData["path"]>["campaign_id"],
    body: DeleteAdsByInventoryReferenceData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteAdsByInventoryReference({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getAdsByInventoryReference(
    campaignId: NonNullable<GetAdsByInventoryReferenceData["path"]>["campaign_id"],
    query: GetAdsByInventoryReferenceData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAdsByInventoryReference({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateBid(
    adId: NonNullable<UpdateBidData["path"]>["ad_id"],
    campaignId: NonNullable<UpdateBidData["path"]>["campaign_id"],
    body: UpdateBidData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateBid({
        client: this.client,
        throwOnError: true,
        path: { ad_id: adId, campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getAdGroups(
    campaignId: NonNullable<GetAdGroupsData["path"]>["campaign_id"],
    query?: GetAdGroupsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAdGroups({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createAdGroup(
    campaignId: NonNullable<CreateAdGroupData["path"]>["campaign_id"],
    body: CreateAdGroupData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createAdGroup({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getAdGroup(
    adGroupId: NonNullable<GetAdGroupData["path"]>["ad_group_id"],
    campaignId: NonNullable<GetAdGroupData["path"]>["campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAdGroup({
        client: this.client,
        throwOnError: true,
        path: { ad_group_id: adGroupId, campaign_id: campaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateAdGroup(
    adGroupId: NonNullable<UpdateAdGroupData["path"]>["ad_group_id"],
    campaignId: NonNullable<UpdateAdGroupData["path"]>["campaign_id"],
    body: UpdateAdGroupData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateAdGroup({
        client: this.client,
        throwOnError: true,
        path: { ad_group_id: adGroupId, campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async suggestBids(
    adGroupId: NonNullable<SuggestBidsData["path"]>["ad_group_id"],
    campaignId: NonNullable<SuggestBidsData["path"]>["campaign_id"],
    body: SuggestBidsData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      suggestBids({
        client: this.client,
        throwOnError: true,
        path: { ad_group_id: adGroupId, campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async suggestKeywords(
    adGroupId: NonNullable<SuggestKeywordsData["path"]>["ad_group_id"],
    campaignId: NonNullable<SuggestKeywordsData["path"]>["campaign_id"],
    body: SuggestKeywordsData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      suggestKeywords({
        client: this.client,
        throwOnError: true,
        path: { ad_group_id: adGroupId, campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async cloneCampaign(
    campaignId: NonNullable<CloneCampaignData["path"]>["campaign_id"],
    body: CloneCampaignData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      cloneCampaign({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getCampaigns(
    query?: GetCampaignsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCampaigns({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createCampaign(
    body: CreateCampaignData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createCampaign({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getCampaign(
    campaignId: NonNullable<GetCampaignData["path"]>["campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCampaign({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async deleteCampaign(
    campaignId: NonNullable<DeleteCampaignData["path"]>["campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteCampaign({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async endCampaign(
    campaignId: NonNullable<EndCampaignData["path"]>["campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      endCampaign({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async findCampaignByAdReference(
    query?: FindCampaignByAdReferenceData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      findCampaignByAdReference({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getCampaignByName(
    query: GetCampaignByNameData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCampaignByName({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async pauseCampaign(
    campaignId: NonNullable<PauseCampaignData["path"]>["campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      pauseCampaign({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async resumeCampaign(
    campaignId: NonNullable<ResumeCampaignData["path"]>["campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      resumeCampaign({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async suggestBudget(
    xEbayCMarketplaceId: NonNullable<SuggestBudgetData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      suggestBudget({
        client: this.client,
        throwOnError: true,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async suggestItems(
    campaignId: NonNullable<SuggestItemsData["path"]>["campaign_id"],
    query?: SuggestItemsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      suggestItems({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async suggestMaxCpc(
    body: SuggestMaxCpcData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      suggestMaxCpc({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async updateAdRateStrategy(
    campaignId: NonNullable<UpdateAdRateStrategyData["path"]>["campaign_id"],
    body: UpdateAdRateStrategyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateAdRateStrategy({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async updateBiddingStrategy(
    campaignId: NonNullable<UpdateBiddingStrategyData["path"]>["campaign_id"],
    body: UpdateBiddingStrategyData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateBiddingStrategy({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async updateCampaignBudget(
    campaignId: NonNullable<UpdateCampaignBudgetData["path"]>["campaign_id"],
    body: UpdateCampaignBudgetData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateCampaignBudget({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async updateCampaignIdentification(
    campaignId: NonNullable<UpdateCampaignIdentificationData["path"]>["campaign_id"],
    body: UpdateCampaignIdentificationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateCampaignIdentification({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkCreateKeyword(
    campaignId: NonNullable<BulkCreateKeywordData["path"]>["campaign_id"],
    body: BulkCreateKeywordData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkCreateKeyword({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdateKeyword(
    campaignId: NonNullable<BulkUpdateKeywordData["path"]>["campaign_id"],
    body: BulkUpdateKeywordData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpdateKeyword({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getKeywords(
    campaignId: NonNullable<GetKeywordsData["path"]>["campaign_id"],
    query?: GetKeywordsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getKeywords({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createKeyword(
    campaignId: NonNullable<CreateKeywordData["path"]>["campaign_id"],
    body: CreateKeywordData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createKeyword({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getKeyword(
    campaignId: NonNullable<GetKeywordData["path"]>["campaign_id"],
    keywordId: NonNullable<GetKeywordData["path"]>["keyword_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getKeyword({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId, keyword_id: keywordId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateKeyword(
    campaignId: NonNullable<UpdateKeywordData["path"]>["campaign_id"],
    keywordId: NonNullable<UpdateKeywordData["path"]>["keyword_id"],
    body: UpdateKeywordData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateKeyword({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId, keyword_id: keywordId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkCreateNegativeKeyword(
    body: BulkCreateNegativeKeywordData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkCreateNegativeKeyword({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpdateNegativeKeyword(
    body: BulkUpdateNegativeKeywordData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpdateNegativeKeyword({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getNegativeKeywords(
    query: GetNegativeKeywordsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getNegativeKeywords({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createNegativeKeyword(
    body: CreateNegativeKeywordData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createNegativeKeyword({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getNegativeKeyword(
    negativeKeywordId: NonNullable<GetNegativeKeywordData["path"]>["negative_keyword_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getNegativeKeyword({
        client: this.client,
        throwOnError: true,
        path: { negative_keyword_id: negativeKeywordId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateNegativeKeyword(
    negativeKeywordId: NonNullable<UpdateNegativeKeywordData["path"]>["negative_keyword_id"],
    body: UpdateNegativeKeywordData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateNegativeKeyword({
        client: this.client,
        throwOnError: true,
        path: { negative_keyword_id: negativeKeywordId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getReport(
    reportId: NonNullable<GetReportData["path"]>["report_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReport({
        client: this.client,
        throwOnError: true,
        path: { report_id: reportId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getReportMetadata(
    query?: GetReportMetadataData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReportMetadata({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getReportMetadataForReportType(
    reportType: NonNullable<GetReportMetadataForReportTypeData["path"]>["report_type"],
    query?: GetReportMetadataForReportTypeData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReportMetadataForReportType({
        client: this.client,
        throwOnError: true,
        path: { report_type: reportType },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getReportTasks(
    query?: GetReportTasksData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReportTasks({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createReportTask(
    body: CreateReportTaskData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createReportTask({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getReportTask(
    reportTaskId: NonNullable<GetReportTaskData["path"]>["report_task_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReportTask({
        client: this.client,
        throwOnError: true,
        path: { report_task_id: reportTaskId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async deleteReportTask(
    reportTaskId: NonNullable<DeleteReportTaskData["path"]>["report_task_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteReportTask({
        client: this.client,
        throwOnError: true,
        path: { report_task_id: reportTaskId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createItemPriceMarkdownPromotion(
    body: CreateItemPriceMarkdownPromotionData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createItemPriceMarkdownPromotion({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getItemPriceMarkdownPromotion(
    promotionId: NonNullable<GetItemPriceMarkdownPromotionData["path"]>["promotion_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getItemPriceMarkdownPromotion({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateItemPriceMarkdownPromotion(
    promotionId: NonNullable<UpdateItemPriceMarkdownPromotionData["path"]>["promotion_id"],
    body: UpdateItemPriceMarkdownPromotionData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateItemPriceMarkdownPromotion({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteItemPriceMarkdownPromotion(
    promotionId: NonNullable<DeleteItemPriceMarkdownPromotionData["path"]>["promotion_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteItemPriceMarkdownPromotion({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createItemPromotion(
    body: CreateItemPromotionData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createItemPromotion({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getItemPromotion(
    promotionId: NonNullable<GetItemPromotionData["path"]>["promotion_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getItemPromotion({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateItemPromotion(
    promotionId: NonNullable<UpdateItemPromotionData["path"]>["promotion_id"],
    body: UpdateItemPromotionData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateItemPromotion({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteItemPromotion(
    promotionId: NonNullable<DeleteItemPromotionData["path"]>["promotion_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteItemPromotion({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getListingSet(
    promotionId: NonNullable<GetListingSetData["path"]>["promotion_id"],
    query?: GetListingSetData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getListingSet({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPromotions(
    query: GetPromotionsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPromotions({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async pausePromotion(
    promotionId: NonNullable<PausePromotionData["path"]>["promotion_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      pausePromotion({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async resumePromotion(
    promotionId: NonNullable<ResumePromotionData["path"]>["promotion_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      resumePromotion({
        client: this.client,
        throwOnError: true,
        path: { promotion_id: promotionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPromotionReports(
    query: GetPromotionReportsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPromotionReports({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPromotionSummaryReport(
    query: GetPromotionSummaryReportData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPromotionSummaryReport({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getEmailCampaigns(
    query?: GetEmailCampaignsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getEmailCampaigns({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createEmailCampaign(
    body: CreateEmailCampaignData["body"],
    xEbayCMarketplaceId: NonNullable<CreateEmailCampaignData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createEmailCampaign({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getEmailCampaign(
    emailCampaignId: NonNullable<GetEmailCampaignData["path"]>["email_campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getEmailCampaign({
        client: this.client,
        throwOnError: true,
        path: { email_campaign_id: emailCampaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateEmailCampaign(
    emailCampaignId: NonNullable<UpdateEmailCampaignData["path"]>["email_campaign_id"],
    body: UpdateEmailCampaignData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateEmailCampaign({
        client: this.client,
        throwOnError: true,
        path: { email_campaign_id: emailCampaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteEmailCampaign(
    emailCampaignId: NonNullable<DeleteEmailCampaignData["path"]>["email_campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteEmailCampaign({
        client: this.client,
        throwOnError: true,
        path: { email_campaign_id: emailCampaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getAudiences(
    query: GetAudiencesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAudiences({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getEmailPreview(
    emailCampaignId: NonNullable<GetEmailPreviewData["path"]>["email_campaign_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getEmailPreview({
        client: this.client,
        throwOnError: true,
        path: { email_campaign_id: emailCampaignId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getEmailReport(
    query: GetEmailReportData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getEmailReport({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async upsertVideoAdsPreferences(
    campaignId: NonNullable<UpsertVideoAdsPreferencesData["path"]>["campaign_id"],
    body: UpsertVideoAdsPreferencesData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      upsertVideoAdsPreferences({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async bulkUpsertVideoAdsPreferences(
    campaignId: NonNullable<BulkUpsertVideoAdsPreferencesData["path"]>["campaign_id"],
    body: BulkUpsertVideoAdsPreferencesData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpsertVideoAdsPreferences({
        client: this.client,
        throwOnError: true,
        path: { campaign_id: campaignId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getSellerPromotionalOffers(
    xEbayCMarketplaceId: NonNullable<GetSellerPromotionalOffersData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    acceptLanguage?: NonNullable<GetSellerPromotionalOffersData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSellerPromotionalOffers({
        client: this.client,
        throwOnError: true,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId, ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async activatePromotion(
    body: ActivatePromotionData["body"],
    xEbayCMarketplaceId: NonNullable<ActivatePromotionData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    acceptLanguage?: NonNullable<ActivatePromotionData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      activatePromotion({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId, ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }
}
