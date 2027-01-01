package com.flatwale.backend.property;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.flatwale.backend.customer.PropertySuggestionRepository;
import com.flatwale.backend.customer.WishlistItemRepository;

@Service
public class PropertyService {

    private final PropertyRepository repository;
    private final WishlistItemRepository wishlistItemRepository;
    private final PropertySuggestionRepository propertySuggestionRepository;

    public PropertyService(
        PropertyRepository repository,
        WishlistItemRepository wishlistItemRepository,
        PropertySuggestionRepository propertySuggestionRepository
    ) {
        this.repository = repository;
        this.wishlistItemRepository = wishlistItemRepository;
        this.propertySuggestionRepository = propertySuggestionRepository;
    }

    public List<Property> findAll() {
        return repository.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    public Property findById(Long id) {
        return repository.findById(id).orElseThrow(() -> new PropertyNotFoundException(id));
    }

    public Property create(PropertyRequest request) {
        return repository.save(toProperty(new Property(), request));
    }

    public Property update(Long id, PropertyRequest request) {
        Property property = findById(id);
        return repository.save(toProperty(property, request));
    }

    @Transactional
    public void delete(Long id) {
        Property property = findById(id);
        wishlistItemRepository.deleteByPropertyId(id);
        propertySuggestionRepository.deleteByPropertyId(id);
        repository.delete(property);
    }

    private Property toProperty(Property property, PropertyRequest request) {
        property.setTitle(request.title());
        property.setLocation(request.location());
        property.setArea(request.area());
        property.setStatus(request.status());
        property.setListingType(request.listingType());
        property.setBhk(request.bhk());
        property.setPrice(request.price());
        property.setValue(request.value());
        property.setType(request.type());
        property.setBeds(request.beds());
        property.setBaths(request.baths());
        property.setSqft(request.sqft());
        property.setCarpetArea(request.carpetArea());
        property.setImage(request.image());
        property.setVideoUrl(request.videoUrl());
        property.setTag(request.tag());
        property.setPossession(request.possession());
        property.setBuilderName(request.builderName());
        property.setReraId(request.reraId());
        property.setFacing(request.facing());
        property.setFloorInfo(request.floorInfo());
        property.setParking(request.parking());
        property.setFurnishing(request.furnishing());
        property.setFeatured(request.featured());
        property.setPreBookingAvailable(request.preBookingAvailable());
        property.setLaunchOffer(request.launchOffer());
        property.setDescription(request.description());
        property.setUsps(request.usps());
        property.setAmenities(request.amenities());
        property.setGallery(request.gallery());
        property.setVideoUrls(request.videoUrls());
        return property;
    }
}
