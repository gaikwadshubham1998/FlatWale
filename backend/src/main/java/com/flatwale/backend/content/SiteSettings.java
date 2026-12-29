package com.flatwale.backend.content;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "site_settings")
public class SiteSettings {
    @Id
    private Long id = 1L;

    private String whatsappNumber;
    private String phoneNumber;
    private String contactEmail;
    private String officeAddress;
    private String heroEyebrow;
    private String heroTitle;
    @Column(length = 1000)
    private String heroSubtitle;
    @Column(length = 1000)
    private String heroVideoUrl;
    private String statProperties;
    private String statClients;
    private String statYears;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getWhatsappNumber() { return whatsappNumber; }
    public void setWhatsappNumber(String whatsappNumber) { this.whatsappNumber = whatsappNumber; }
    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
    public String getContactEmail() { return contactEmail; }
    public void setContactEmail(String contactEmail) { this.contactEmail = contactEmail; }
    public String getOfficeAddress() { return officeAddress; }
    public void setOfficeAddress(String officeAddress) { this.officeAddress = officeAddress; }
    public String getHeroEyebrow() { return heroEyebrow; }
    public void setHeroEyebrow(String heroEyebrow) { this.heroEyebrow = heroEyebrow; }
    public String getHeroTitle() { return heroTitle; }
    public void setHeroTitle(String heroTitle) { this.heroTitle = heroTitle; }
    public String getHeroSubtitle() { return heroSubtitle; }
    public void setHeroSubtitle(String heroSubtitle) { this.heroSubtitle = heroSubtitle; }
    public String getHeroVideoUrl() { return heroVideoUrl; }
    public void setHeroVideoUrl(String heroVideoUrl) { this.heroVideoUrl = heroVideoUrl; }
    public String getStatProperties() { return statProperties; }
    public void setStatProperties(String statProperties) { this.statProperties = statProperties; }
    public String getStatClients() { return statClients; }
    public void setStatClients(String statClients) { this.statClients = statClients; }
    public String getStatYears() { return statYears; }
    public void setStatYears(String statYears) { this.statYears = statYears; }
}
