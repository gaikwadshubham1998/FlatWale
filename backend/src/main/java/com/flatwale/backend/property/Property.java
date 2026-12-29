package com.flatwale.backend.property;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;

@Entity
@Table(name = "properties")
public class Property {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false)
    private String area;

    @Column(nullable = false)
    private String status;

    private String listingType = "Sell"; // Sell, Rent, Lease, Commercial

    @Column(nullable = false)
    private String bhk;

    @Column(nullable = false)
    private String price;

    @Column(name = "property_value", nullable = false)
    private Double value;

    @Column(nullable = false)
    private String type;

    private Integer beds;
    private Integer baths;
    private Integer sqft;
    private Integer carpetArea;

    @Column(length = 1000)
    private String image;

    @Column(length = 1000)
    private String videoUrl;

    private String tag;
    private String possession;
    private String builderName;
    private String reraId;
    private String facing;
    private String floorInfo;
    private String parking;
    private String furnishing;
    private Boolean featured = Boolean.FALSE;
    private Boolean preBookingAvailable = Boolean.FALSE;
    private String launchOffer;

    @Column(length = 4000)
    private String description;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "property_usps", joinColumns = @JoinColumn(name = "property_id"))
    @Column(name = "usp", length = 500)
    private List<String> usps = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "property_amenities", joinColumns = @JoinColumn(name = "property_id"))
    @Column(name = "amenity")
    private List<String> amenities = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "property_gallery", joinColumns = @JoinColumn(name = "property_id"))
    @Column(name = "image_url", length = 1000)
    private List<String> gallery = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "property_videos", joinColumns = @JoinColumn(name = "property_id"))
    @Column(name = "video_url", length = 1000)
    private List<String> videoUrls = new ArrayList<>();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getArea() { return area; }
    public void setArea(String area) { this.area = area; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getListingType() { return listingType; }
    public void setListingType(String listingType) { this.listingType = (listingType == null || listingType.isBlank()) ? "Sell" : listingType; }
    public String getBhk() { return bhk; }
    public void setBhk(String bhk) { this.bhk = bhk; }
    public String getPrice() { return price; }
    public void setPrice(String price) { this.price = price; }
    public Double getValue() { return value; }
    public void setValue(Double value) { this.value = value; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Integer getBeds() { return beds; }
    public void setBeds(Integer beds) { this.beds = beds; }
    public Integer getBaths() { return baths; }
    public void setBaths(Integer baths) { this.baths = baths; }
    public Integer getSqft() { return sqft; }
    public void setSqft(Integer sqft) { this.sqft = sqft; }
    public Integer getCarpetArea() { return carpetArea; }
    public void setCarpetArea(Integer carpetArea) { this.carpetArea = carpetArea; }
    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }
    public String getTag() { return tag; }
    public void setTag(String tag) { this.tag = tag; }
    public String getPossession() { return possession; }
    public void setPossession(String possession) { this.possession = possession; }
    public String getBuilderName() { return builderName; }
    public void setBuilderName(String builderName) { this.builderName = builderName; }
    public String getReraId() { return reraId; }
    public void setReraId(String reraId) { this.reraId = reraId; }
    public String getFacing() { return facing; }
    public void setFacing(String facing) { this.facing = facing; }
    public String getFloorInfo() { return floorInfo; }
    public void setFloorInfo(String floorInfo) { this.floorInfo = floorInfo; }
    public String getParking() { return parking; }
    public void setParking(String parking) { this.parking = parking; }
    public String getFurnishing() { return furnishing; }
    public void setFurnishing(String furnishing) { this.furnishing = furnishing; }
    public Boolean getFeatured() { return featured; }
    public void setFeatured(Boolean featured) { this.featured = featured != null ? featured : Boolean.FALSE; }
    public Boolean getPreBookingAvailable() { return preBookingAvailable; }
    public void setPreBookingAvailable(Boolean preBookingAvailable) { this.preBookingAvailable = preBookingAvailable != null ? preBookingAvailable : Boolean.FALSE; }
    public String getLaunchOffer() { return launchOffer; }
    public void setLaunchOffer(String launchOffer) { this.launchOffer = launchOffer; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public List<String> getUsps() { return usps; }
    public void setUsps(List<String> usps) { this.usps = usps == null ? new ArrayList<>() : usps; }
    public List<String> getAmenities() { return amenities; }
    public void setAmenities(List<String> amenities) { this.amenities = amenities == null ? new ArrayList<>() : amenities; }
    public List<String> getGallery() { return gallery; }
    public void setGallery(List<String> gallery) { this.gallery = gallery == null ? new ArrayList<>() : gallery; }
    public List<String> getVideoUrls() { return videoUrls; }
    public void setVideoUrls(List<String> videoUrls) { this.videoUrls = videoUrls == null ? new ArrayList<>() : videoUrls; }
}
