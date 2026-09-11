"use client";

export const ANALYTICS_EVENT = "ks2:analytics";

export const ANALYTICS_EVENTS = {
  koreaLensViewed: "korea_lens_viewed",
  koreaLensChoiceSelected: "korea_lens_choice_selected",
  koreaLensSaved: "korea_lens_saved",
  koreaLensPlaceExpanded: "korea_lens_place_expanded",
  koreaLensSourceOpened: "korea_lens_source_opened",
  koreaLensTripCutViewed: "korea_lens_trip_cut_viewed",
  koreaLensMapToggled: "korea_lens_map_toggled",
  koreaLensNextActionOpened: "korea_lens_next_action_opened",
  koreaLensSourcesToggled: "korea_lens_sources_toggled",
  myKoreaLensViewed: "my_korea_lens_viewed",
  myKoreaLensStarted: "my_korea_lens_started",
  myKoreaLensTitleSelected: "my_korea_lens_title_selected",
  myKoreaLensTitleRemoved: "my_korea_lens_title_removed",
  myKoreaLensGenerated: "my_korea_lens_generated",
  myKoreaLensSaved: "my_korea_lens_saved",
  myKoreaLensShared: "my_korea_lens_shared",
  myKoreaLensResumed: "my_korea_lens_resumed",
  myKoreaLensReset: "my_korea_lens_reset",
  myKoreaLensRecommendationOpened: "my_korea_lens_recommendation_opened",
  tripEditionViewed: "trip_edition_viewed",
  tripEditionCheckoutStarted: "trip_edition_checkout_started",
  tripEditionCheckoutError: "trip_edition_checkout_error",
  tripEditionPurchased: "trip_edition_purchased",
  tripEditionDownloaded: "trip_edition_downloaded",
} as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

export function emitAnalyticsEvent(
  name: AnalyticsEventName,
  parameters: Record<string, unknown> = {},
) {
  window.dispatchEvent(new CustomEvent(ANALYTICS_EVENT, {
    detail: { name, ...parameters },
  }));
}
