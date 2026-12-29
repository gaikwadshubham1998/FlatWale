package com.flatwale.backend.property;

import java.util.List;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record PropertyRequest(
    @NotBlank String title,
    @NotBlank String location,
    @NotBlank String area,
    @NotBlank String status,
    String listingType,
    @NotBlank String bhk,
    @NotBlank String price,
    @NotNull @Positive Double value,
    @NotBlank String type,
    @Positive Integer beds,
    @Positive Integer baths,
    @Positive Integer sqft,
    @Positive Integer carpetArea,
    String image,
    String videoUrl,
    String tag,
    String possession,
    String builderName,
    String reraId,
    String facing,
    String floorInfo,
    String parking,
    String furnishing,
    Boolean featured,
    Boolean preBookingAvailable,
    String launchOffer,
    String description,
    List<String> usps,
    List<String> amenities,
    List<String> gallery,
    List<String> videoUrls
) {}
