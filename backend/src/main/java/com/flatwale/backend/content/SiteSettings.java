package com.flatwale.backend.content;

import com.fasterxml.jackson.annotation.JsonIgnore;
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
    private String officeHours;
    @Column(length = 1500)
    private String mapEmbedUrl;

    private String heroEyebrow;
    private String heroTitle;
    @Column(length = 1000)
    private String heroSubtitle;
    @Column(length = 1000)
    private String heroVideoUrl;
    private String statProperties;
    private String statClients;
    private String statYears;

    // About Page Content
    private String aboutEyebrow;
    private String aboutHeadline;
    @Column(length = 1000)
    private String aboutSubtitle;
    @Column(length = 1000)
    private String aboutImage;
    private String aboutSectionEyebrow;
    private String aboutSectionTitle;
    @Column(length = 2000)
    private String aboutBody1;
    @Column(length = 2000)
    private String aboutBody2;
    private String aboutStat1Value;
    private String aboutStat1Label;
    private String aboutStat2Value;
    private String aboutStat2Label;
    private String aboutStat3Value;
    private String aboutStat3Label;
    private String aboutValuesEyebrow;
    private String aboutValuesTitle;
    private String aboutValue1Title;
    @Column(length = 1000)
    private String aboutValue1Desc;
    private String aboutValue2Title;
    @Column(length = 1000)
    private String aboutValue2Desc;
    private String aboutValue3Title;
    @Column(length = 1000)
    private String aboutValue3Desc;

    // Website Color Theme
    private String themePrimary;
    private String themeAccent;
    private String themeSurface;

    // Contact Page FAQs (JSON array of {question, answer})
    @Column(length = 8000)
    private String faqsJson;

    // Website Button Labels (JSON object of key -> label)
    @Column(length = 4000)
    private String buttonLabelsJson;

    // Homepage Branded Showcase Banner
    @Column(length = 1000)
    private String showcaseImage;
    private String showcaseEyebrow;
    private String showcaseTitle;
    @Column(length = 1500)
    private String showcaseDescription;
    private String showcasePrimaryBtn;
    private String showcaseSecondaryBtn;

    @JsonIgnore
    private String adminPasswordHash;

    // About Page Founder Section
    private String founderName;
    private String founderRole;
    @Column(length = 1000)
    private String founderImage;
    @Column(length = 2000)
    private String founderBio;
    @Column(length = 1000)
    private String founderQuote;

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
    public String getOfficeHours() { return officeHours; }
    public void setOfficeHours(String officeHours) { this.officeHours = officeHours; }
    public String getMapEmbedUrl() { return mapEmbedUrl; }
    public void setMapEmbedUrl(String mapEmbedUrl) { this.mapEmbedUrl = mapEmbedUrl; }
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

    public String getAboutEyebrow() { return aboutEyebrow; }
    public void setAboutEyebrow(String aboutEyebrow) { this.aboutEyebrow = aboutEyebrow; }
    public String getAboutHeadline() { return aboutHeadline; }
    public void setAboutHeadline(String aboutHeadline) { this.aboutHeadline = aboutHeadline; }
    public String getAboutSubtitle() { return aboutSubtitle; }
    public void setAboutSubtitle(String aboutSubtitle) { this.aboutSubtitle = aboutSubtitle; }
    public String getAboutImage() { return aboutImage; }
    public void setAboutImage(String aboutImage) { this.aboutImage = aboutImage; }
    public String getAboutSectionEyebrow() { return aboutSectionEyebrow; }
    public void setAboutSectionEyebrow(String aboutSectionEyebrow) { this.aboutSectionEyebrow = aboutSectionEyebrow; }
    public String getAboutSectionTitle() { return aboutSectionTitle; }
    public void setAboutSectionTitle(String aboutSectionTitle) { this.aboutSectionTitle = aboutSectionTitle; }
    public String getAboutBody1() { return aboutBody1; }
    public void setAboutBody1(String aboutBody1) { this.aboutBody1 = aboutBody1; }
    public String getAboutBody2() { return aboutBody2; }
    public void setAboutBody2(String aboutBody2) { this.aboutBody2 = aboutBody2; }
    public String getAboutStat1Value() { return aboutStat1Value; }
    public void setAboutStat1Value(String aboutStat1Value) { this.aboutStat1Value = aboutStat1Value; }
    public String getAboutStat1Label() { return aboutStat1Label; }
    public void setAboutStat1Label(String aboutStat1Label) { this.aboutStat1Label = aboutStat1Label; }
    public String getAboutStat2Value() { return aboutStat2Value; }
    public void setAboutStat2Value(String aboutStat2Value) { this.aboutStat2Value = aboutStat2Value; }
    public String getAboutStat2Label() { return aboutStat2Label; }
    public void setAboutStat2Label(String aboutStat2Label) { this.aboutStat2Label = aboutStat2Label; }
    public String getAboutStat3Value() { return aboutStat3Value; }
    public void setAboutStat3Value(String aboutStat3Value) { this.aboutStat3Value = aboutStat3Value; }
    public String getAboutStat3Label() { return aboutStat3Label; }
    public void setAboutStat3Label(String aboutStat3Label) { this.aboutStat3Label = aboutStat3Label; }
    public String getAboutValuesEyebrow() { return aboutValuesEyebrow; }
    public void setAboutValuesEyebrow(String aboutValuesEyebrow) { this.aboutValuesEyebrow = aboutValuesEyebrow; }
    public String getAboutValuesTitle() { return aboutValuesTitle; }
    public void setAboutValuesTitle(String aboutValuesTitle) { this.aboutValuesTitle = aboutValuesTitle; }
    public String getAboutValue1Title() { return aboutValue1Title; }
    public void setAboutValue1Title(String aboutValue1Title) { this.aboutValue1Title = aboutValue1Title; }
    public String getAboutValue1Desc() { return aboutValue1Desc; }
    public void setAboutValue1Desc(String aboutValue1Desc) { this.aboutValue1Desc = aboutValue1Desc; }
    public String getAboutValue2Title() { return aboutValue2Title; }
    public void setAboutValue2Title(String aboutValue2Title) { this.aboutValue2Title = aboutValue2Title; }
    public String getAboutValue2Desc() { return aboutValue2Desc; }
    public void setAboutValue2Desc(String aboutValue2Desc) { this.aboutValue2Desc = aboutValue2Desc; }
    public String getAboutValue3Title() { return aboutValue3Title; }
    public void setAboutValue3Title(String aboutValue3Title) { this.aboutValue3Title = aboutValue3Title; }
    public String getAboutValue3Desc() { return aboutValue3Desc; }
    public void setAboutValue3Desc(String aboutValue3Desc) { this.aboutValue3Desc = aboutValue3Desc; }

    public String getThemePrimary() { return themePrimary; }
    public void setThemePrimary(String themePrimary) { this.themePrimary = themePrimary; }
    public String getThemeAccent() { return themeAccent; }
    public void setThemeAccent(String themeAccent) { this.themeAccent = themeAccent; }
    public String getThemeSurface() { return themeSurface; }
    public void setThemeSurface(String themeSurface) { this.themeSurface = themeSurface; }
    public String getFaqsJson() { return faqsJson; }
    public void setFaqsJson(String faqsJson) { this.faqsJson = faqsJson; }
    public String getButtonLabelsJson() { return buttonLabelsJson; }
    public void setButtonLabelsJson(String buttonLabelsJson) { this.buttonLabelsJson = buttonLabelsJson; }
    public String getShowcaseImage() { return showcaseImage; }
    public void setShowcaseImage(String showcaseImage) { this.showcaseImage = showcaseImage; }
    public String getShowcaseEyebrow() { return showcaseEyebrow; }
    public void setShowcaseEyebrow(String showcaseEyebrow) { this.showcaseEyebrow = showcaseEyebrow; }
    public String getShowcaseTitle() { return showcaseTitle; }
    public void setShowcaseTitle(String showcaseTitle) { this.showcaseTitle = showcaseTitle; }
    public String getShowcaseDescription() { return showcaseDescription; }
    public void setShowcaseDescription(String showcaseDescription) { this.showcaseDescription = showcaseDescription; }
    public String getShowcasePrimaryBtn() { return showcasePrimaryBtn; }
    public void setShowcasePrimaryBtn(String showcasePrimaryBtn) { this.showcasePrimaryBtn = showcasePrimaryBtn; }
    public String getShowcaseSecondaryBtn() { return showcaseSecondaryBtn; }
    public void setShowcaseSecondaryBtn(String showcaseSecondaryBtn) { this.showcaseSecondaryBtn = showcaseSecondaryBtn; }
    public String getAdminPasswordHash() { return adminPasswordHash; }
    public void setAdminPasswordHash(String adminPasswordHash) { this.adminPasswordHash = adminPasswordHash; }
    public String getFounderName() { return founderName; }
    public void setFounderName(String founderName) { this.founderName = founderName; }
    public String getFounderRole() { return founderRole; }
    public void setFounderRole(String founderRole) { this.founderRole = founderRole; }
    public String getFounderImage() { return founderImage; }
    public void setFounderImage(String founderImage) { this.founderImage = founderImage; }
    public String getFounderBio() { return founderBio; }
    public void setFounderBio(String founderBio) { this.founderBio = founderBio; }
    public String getFounderQuote() { return founderQuote; }
    public void setFounderQuote(String founderQuote) { this.founderQuote = founderQuote; }
}
