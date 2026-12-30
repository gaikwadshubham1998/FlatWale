package com.flatwale.backend.property;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import com.flatwale.backend.content.Article;
import com.flatwale.backend.content.ArticleRepository;
import com.flatwale.backend.content.HeroSlide;
import com.flatwale.backend.content.HeroSlideRepository;
import com.flatwale.backend.content.Partner;
import com.flatwale.backend.content.PartnerRepository;
import com.flatwale.backend.content.SiteSettings;
import com.flatwale.backend.content.SiteSettingsRepository;
import com.flatwale.backend.content.Testimonial;
import com.flatwale.backend.content.TestimonialRepository;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

@Component
public class DataInitializer implements CommandLineRunner {

    private final PropertyRepository repository;
    private final HeroSlideRepository heroSlideRepository;
    private final TestimonialRepository testimonialRepository;
    private final PartnerRepository partnerRepository;
    private final ArticleRepository articleRepository;
    private final SiteSettingsRepository siteSettingsRepository;
    private final ObjectMapper objectMapper;

    public DataInitializer(
        PropertyRepository repository,
        HeroSlideRepository heroSlideRepository,
        TestimonialRepository testimonialRepository,
        PartnerRepository partnerRepository,
        ArticleRepository articleRepository,
        SiteSettingsRepository siteSettingsRepository,
        ObjectMapper objectMapper
    ) {
        this.repository = repository;
        this.heroSlideRepository = heroSlideRepository;
        this.testimonialRepository = testimonialRepository;
        this.partnerRepository = partnerRepository;
        this.articleRepository = articleRepository;
        this.siteSettingsRepository = siteSettingsRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(String... args) throws IOException {
        seedProperties();
        seedHeroSlides();
        seedTestimonials();
        seedPartners();
        seedArticles();
        seedSiteSettings();
    }

    private void seedProperties() throws IOException {
        if (repository.count() == 0) {
            try (InputStream stream = new ClassPathResource("data/properties.json").getInputStream()) {
                List<Property> properties = objectMapper.readValue(stream, new TypeReference<List<Property>>() {});
                repository.saveAll(properties);
            }
        }
        // Enrich any existing records that were created before USP / listingType / featured fields existed
        List<Property> existing = repository.findAll();
        boolean updated = false;
        boolean hasRentOrLease = false;
        boolean hasLaunchingSoon = false;
        for (Property p : existing) {
            if ("Rent".equalsIgnoreCase(p.getListingType()) || "Lease".equalsIgnoreCase(p.getListingType())) {
                hasRentOrLease = true;
            }
            if ("Launching Soon".equalsIgnoreCase(p.getStatus()) || "Pre-Booking Open".equalsIgnoreCase(p.getStatus())) {
                hasLaunchingSoon = true;
            }
            if (p.getListingType() == null || p.getListingType().isBlank()) {
                p.setListingType("Sell");
                updated = true;
            }
            if ("New Launch".equalsIgnoreCase(p.getStatus()) && !Boolean.TRUE.equals(p.getPreBookingAvailable())) {
                p.setPreBookingAvailable(true);
                if (p.getLaunchOffer() == null || p.getLaunchOffer().isBlank()) {
                    p.setLaunchOffer("Early-Bird Launch Benefit · Priority Floor Choice");
                }
                updated = true;
            }
            if (p.getUsps() == null || p.getUsps().isEmpty()) {
                p.setUsps(List.of(
                    "RERA Verified & Clear Title",
                    "Zero Brokerage Direct Deal",
                    "Prime " + p.getArea() + " Connectivity",
                    "High Natural Light & Ventilation"
                ));
                if (p.getFacing() == null) p.setFacing("East Facing (Vastu Compliant)");
                if (p.getFloorInfo() == null) p.setFloorInfo("Higher Floor · Panoramic View");
                if (p.getParking() == null) p.setParking("2 Covered Car Parking");
                if (p.getFurnishing() == null) p.setFurnishing("Semi-Furnished");
                if (p.getBuilderName() == null) p.setBuilderName("FLATWALE Verified");
                if (p.getReraId() == null) p.setReraId("P5210004" + String.format("%04d", p.getId() != null ? p.getId() : 1));
                if (p.getFeatured() == null) p.setFeatured(p.getId() != null && p.getId() <= 6);
                updated = true;
            }
        }
        if (updated) {
            repository.saveAll(existing);
        }
        if (!hasRentOrLease) {
            seedRentAndLeaseSamples();
        }
        if (!hasLaunchingSoon) {
            seedLaunchAndPreBookingSamples();
        }
    }

    private void seedLaunchAndPreBookingSamples() {
        Property p1 = new Property();
        p1.setTitle("Balewadi Crest Residences");
        p1.setLocation("Balewadi, Pune");
        p1.setArea("Balewadi");
        p1.setStatus("Launching Soon");
        p1.setListingType("Sell");
        p1.setBhk("3 BHK");
        p1.setPrice("₹ 2.6 Cr");
        p1.setValue(2.6);
        p1.setType("Apartment");
        p1.setBeds(3);
        p1.setBaths(3);
        p1.setSqft(1650);
        p1.setCarpetArea(1285);
        p1.setImage("assets/properties/skyview.jpg");
        p1.setVideoUrl("https://www.youtube.com/watch?v=TrMbWc3s7DU");
        p1.setTag("Launching Soon");
        p1.setPossession("Dec 2028");
        p1.setBuilderName("VTP Realty");
        p1.setReraId("P52100051101");
        p1.setFacing("East Facing");
        p1.setFloorInfo("High-Rise · 28 Floors");
        p1.setParking("2 Covered");
        p1.setFurnishing("Unfurnished");
        p1.setFeatured(false);
        p1.setPreBookingAvailable(true);
        p1.setLaunchOffer("Pre-Booking ₹4L Early-Bird Benefit");
        p1.setUsps(List.of("2 mins from Balewadi High Street", "Rooftop Infinity Pool & Sky Lounge", "Zero Floor Rise on Pre-Booking", "IGBC Gold Pre-Certified"));
        p1.setAmenities(List.of("Infinity Pool", "Clubhouse", "Sky Lounge", "EV Charging"));
        p1.setGallery(List.of("assets/properties/skyview.jpg", "assets/properties/apartment.jpg", "assets/properties/clubhouse.jpg"));
        p1.setDescription("Upcoming luxury 3 BHK high-rise residences in Balewadi with priority pre-booking advantages.");

        Property p2 = new Property();
        p2.setTitle("Pashan Hilltop Reserve");
        p2.setLocation("Pashan, Pune");
        p2.setArea("Pashan");
        p2.setStatus("Pre-Booking Open");
        p2.setListingType("Sell");
        p2.setBhk("4 BHK");
        p2.setPrice("₹ 4.1 Cr");
        p2.setValue(4.1);
        p2.setType("Apartment");
        p2.setBeds(4);
        p2.setBaths(4);
        p2.setSqft(2450);
        p2.setCarpetArea(1910);
        p2.setImage("assets/properties/garden-home.jpg");
        p2.setVideoUrl("https://www.youtube.com/watch?v=TrMbWc3s7DU");
        p2.setTag("Pre-Booking");
        p2.setPossession("Mar 2029");
        p2.setBuilderName("Rohan Builders");
        p2.setReraId("P52100051102");
        p2.setFacing("North-East Facing");
        p2.setFloorInfo("Low-Density · 2 Flats/Floor");
        p2.setParking("2 Covered");
        p2.setFurnishing("Semi-Furnished");
        p2.setFeatured(false);
        p2.setPreBookingAvailable(true);
        p2.setLaunchOffer("Priority Unit Selection + Flexible Payment Plan");
        p2.setUsps(List.of("Overlooking Pashan Lake & Forest", "Only 2 Residences Per Floor", "Private Elevator Lobby", "100% Vastu Compliant"));
        p2.setAmenities(List.of("Forest Trail", "Clubhouse", "Gym", "24x7 Security"));
        p2.setGallery(List.of("assets/properties/garden-home.jpg", "assets/properties/villa.jpg", "assets/properties/marina.jpg"));
        p2.setDescription("Exclusive low-density 4 BHK hilltop residences in Pashan now open for priority pre-booking.");

        repository.saveAll(List.of(p1, p2));
    }

    private void seedRentAndLeaseSamples() {
        Property rent1 = new Property();
        rent1.setTitle("Koregaon Park Executive 3 BHK");
        rent1.setLocation("Koregaon Park, Pune");
        rent1.setArea("Koregaon Park");
        rent1.setStatus("Ready to Move");
        rent1.setListingType("Rent");
        rent1.setBhk("3 BHK");
        rent1.setPrice("₹ 85,000 / mo");
        rent1.setValue(0.085);
        rent1.setType("Apartment");
        rent1.setBeds(3);
        rent1.setBaths(3);
        rent1.setSqft(1850);
        rent1.setCarpetArea(1440);
        rent1.setImage("assets/properties/apartment.jpg");
        rent1.setVideoUrl("https://www.youtube.com/watch?v=TrMbWc3s7DU");
        rent1.setTag("For Rent");
        rent1.setPossession("Immediate");
        rent1.setBuilderName("Panchshil Realty");
        rent1.setFacing("East Facing");
        rent1.setFloorInfo("9th of 16 Floors");
        rent1.setParking("2 Covered");
        rent1.setFurnishing("Fully Furnished");
        rent1.setFeatured(true);
        rent1.setUsps(List.of("Fully Furnished Luxury Flat", "Zero Brokerage Owner Deal", "Walkable to Osho Park & Cafes", "24x7 Power Backup & Security"));
        rent1.setAmenities(List.of("Clubhouse", "Gym", "Power backup", "Covered parking"));
        rent1.setGallery(List.of("assets/properties/apartment.jpg", "assets/properties/marina.jpg", "assets/properties/clubhouse.jpg"));
        rent1.setDescription("A designer fully-furnished 3 BHK apartment in Koregaon Park available for immediate family or corporate rent.");

        Property lease1 = new Property();
        lease1.setTitle("Baner Corporate Duplex Lease");
        lease1.setLocation("Baner, Pune");
        lease1.setArea("Baner");
        lease1.setStatus("Ready to Move");
        lease1.setListingType("Lease");
        lease1.setBhk("4 BHK");
        lease1.setPrice("₹ 1.45 L / mo");
        lease1.setValue(0.145);
        lease1.setType("Penthouse");
        lease1.setBeds(4);
        lease1.setBaths(4);
        lease1.setSqft(2900);
        lease1.setCarpetArea(2260);
        lease1.setImage("assets/properties/penthouse.jpg");
        lease1.setVideoUrl("https://www.youtube.com/watch?v=TrMbWc3s7DU");
        lease1.setTag("Long Lease");
        lease1.setPossession("Immediate");
        lease1.setBuilderName("Kolte-Patil");
        lease1.setFacing("North-East Facing");
        lease1.setFloorInfo("15th of 20 Floors");
        lease1.setParking("3 Covered");
        lease1.setFurnishing("Designer Furnished");
        lease1.setFeatured(false);
        lease1.setUsps(List.of("3-Year Lock-in Corporate Lease", "Private Terrace & Home Office", "5 mins from Baner High Street", "Modular Kitchen & VRV AC"));
        lease1.setAmenities(List.of("Private terrace", "Clubhouse", "Gym", "Covered parking"));
        lease1.setGallery(List.of("assets/properties/penthouse.jpg", "assets/properties/villa.jpg", "assets/properties/apartment.jpg"));
        lease1.setDescription("Spacious 4 BHK duplex available on long-term corporate or expat lease in Baner.");

        repository.saveAll(List.of(rent1, lease1));
    }

    private void seedHeroSlides() {
        if (heroSlideRepository.count() > 0) return;
        heroSlideRepository.saveAll(List.of(
            slide(1, "Verified Pune Flats", "Homes designed for a better life",
                "Discover architecturally exceptional flats and residences in Pune's finest neighbourhoods.",
                "RERA verified · Zero hidden fees", "properties.html", "Explore properties", "assets/hero/home.jpg"),
            slide(2, "Personal Property Guidance", "A trusted team behind every move",
                "Meet local property specialists who listen, advise and stay with you from site visit to handover.",
                "Dedicated advisors in Pune", "contact.html", "Talk to an advisor", "assets/hero/sales-team.jpg"),
            slide(3, "Modern Addresses", "Exceptional living in prime locations",
                "Explore ready-to-move and new-launch flats near IT hubs, top schools and lifestyle destinations.",
                "Prime Pune locations", "properties.html", "Browse locations", "assets/hero/city.jpg"),
            slide(4, "Dedicated Sales Team", "Guidance that feels personal",
                "From your first shortlist to final registration, we highlight every flat's true USPs and value.",
                "From search to handover", "contact.html", "Start your enquiry", "assets/hero/team.jpg")
        ));
    }

    private HeroSlide slide(int order, String tag, String title, String caption, String detail, String link, String linkText, String image) {
        HeroSlide s = new HeroSlide();
        s.setSortOrder(order);
        s.setTag(tag);
        s.setTitle(title);
        s.setCaption(caption);
        s.setDetail(detail);
        s.setLink(link);
        s.setLinkText(linkText);
        s.setImage(image);
        return s;
    }

    private void seedTestimonials() {
        if (testimonialRepository.count() > 0) return;
        testimonialRepository.saveAll(List.of(
            testimonial("Ananya Mehta", "Homeowner · Kharadi", "FLATWALE made the entire process seamless. Every USP they showed matched reality and we closed in three weeks.", "AM"),
            testimonial("Rohan Kapoor", "Investor · Baner", "The listings are curated beautifully. No spam, only genuine RERA-verified flats with clear carpet area details.", "RK"),
            testimonial("Neha Sharma", "Homeowner · Viman Nagar", "As a first-time buyer, I appreciated the video walkthroughs, patient advice and transparent pricing.", "NS"),
            testimonial("Vikram Joshi", "Property Seller · Aundh", "They understood my flat's USPs and brought serious, pre-qualified buyers without unnecessary hassle.", "VJ"),
            testimonial("Pooja & Arjun", "Homeowners · Kalyani Nagar", "Every site visit was organised well and the team explained each detail with complete honesty.", "PA"),
            testimonial("Siddharth Rao", "Investor · Hinjawadi", "The local market insight and side-by-side flat comparison helped me choose a high-yield property.", "SR")
        ));
    }

    private Testimonial testimonial(String name, String role, String quote, String initials) {
        Testimonial t = new Testimonial();
        t.setName(name);
        t.setRole(role);
        t.setQuote(quote);
        t.setInitials(initials);
        return t;
    }

    private void seedPartners() {
        if (partnerRepository.count() > 0) return;
        partnerRepository.saveAll(List.of(
            partner("BUILDER", "Panchshil", "panchshil.com", null, "Iconic developments"),
            partner("BUILDER", "Godrej Properties", null, "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fwww.godrejproperties.com&sz=128", "Trusted legacy"),
            partner("BUILDER", "Kolte-Patil", "koltepatil.com", null, "Modern communities"),
            partner("BUILDER", "Lodha", null, "https://www.lodhagroup.com/sites/default/files/projects/logo/Lodha-Logo_0.svg", "Global standards"),
            partner("BUILDER", "VTP Realty", "vtprealty.in", null, "Future-ready homes"),
            partner("BUILDER", "K Raheja Corp", "krahejacorp.com", null, "Premium addresses"),
            partner("BUILDER", "Rohan Builders", "rohanbuilders.com", null, "Quality living"),
            partner("BANK", "HDFC Bank", "hdfcbank.com", null, "Home loans"),
            partner("BANK", "State Bank of India", "onlinesbi.sbi", null, "Home financing"),
            partner("BANK", "ICICI Bank", "icicibank.com", null, "Home loans"),
            partner("BANK", "Axis Bank", "axisbank.com", null, "Housing finance"),
            partner("BANK", "Kotak Mahindra Bank", "kotak.com", null, "Home loans"),
            partner("BANK", "Bank of Baroda", "bankofbaroda.in", null, "Housing loans"),
            partner("BANK", "Punjab National Bank", null, "https://www.google.com/s2/favicons?domain_url=https%3A%2F%2Fwww.pnbindia.in&sz=128", "Home finance")
        ));
    }

    private Partner partner(String category, String name, String domain, String logo, String tagline) {
        Partner p = new Partner();
        p.setCategory(category);
        p.setName(name);
        p.setDomain(domain);
        p.setLogo(logo);
        p.setTagline(tagline);
        return p;
    }

    private void seedArticles() {
        if (articleRepository.count() > 0) return;
        articleRepository.saveAll(List.of(
            article("Buying guide", "What to check before buying a premium home in Pune", "7 min read",
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&auto=format&fit=crop&q=85",
                "A premium home is a major decision. A clear checklist helps you balance lifestyle, documents and long-term value.",
                List.of(
                    "Start with the location||Look beyond the immediate address. Review commute times, daily conveniences, road access, neighbourhood development and the quality of nearby homes.",
                    "Verify ownership and approvals||Confirm the RERA registration, title, sale deed, approved plans and applicable occupancy or completion certificates.",
                    "Compare carpet area & USPs||Always evaluate price per sq.ft on usable carpet area, natural light, ventilation, floor level and builder track record."
                )),
            article("Neighbourhoods", "Why Kharadi continues to attract premium buyers", "5 min read",
                "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&auto=format&fit=crop&q=85",
                "Kharadi combines strong connectivity with an increasingly complete lifestyle, making it a popular choice for modern home seekers.",
                List.of(
                    "A connected address||Easy access to major employment hubs, the airport corridor and eastern Pune gives residents practical convenience.",
                    "Everyday lifestyle||Restaurants, schools, healthcare and retail are increasingly available close to home, reducing the need for long journeys.",
                    "Strong rental & resale demand||Consistent IT and executive demand keeps Kharadi flats liquid and resilient over the long term."
                )),
            article("Market insights", "Villa or apartment: choosing the right Pune home", "6 min read",
                "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&auto=format&fit=crop&q=85",
                "Both formats can offer excellent living. The right choice depends on your priorities for privacy, space, maintenance and investment.",
                List.of(
                    "Choose space and privacy||A villa provides larger private areas and control over surroundings, while a luxury apartment offers managed security and clubhouse convenience.",
                    "Review ongoing costs||Consider maintenance, security, common facilities and the time required to manage a larger independent home.",
                    "Match the property to your plans||Think about family needs, future flexibility and resale liquidity."
                )),
            article("Expert advice", "Questions every home buyer should ask an advisor", "4 min read",
                "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&auto=format&fit=crop&q=85",
                "Good questions lead to better decisions. Ask for clear answers on ownership, value, approvals and the complete buying process.",
                List.of(
                    "Ask what is included||Understand the exact unit, covered parking, club membership, GST/stamp duty and any exclusions before comparing prices.",
                    "Ask for evidence||Request RERA documents, floor plans and comparable sales in the same micro-market.",
                    "Ask about the next steps||Clarify the booking process, home loan tie-ups, payment schedule and handover timeline."
                ))
        ));
    }

    private Article article(String category, String title, String readTime, String image, String intro, List<String> sections) {
        Article a = new Article();
        a.setCategory(category);
        a.setTitle(title);
        a.setReadTime(readTime);
        a.setImage(image);
        a.setIntro(intro);
        a.setSections(sections);
        return a;
    }

    private void seedSiteSettings() {
        SiteSettings s = siteSettingsRepository.findById(1L).orElse(null);
        if (s != null) {
            boolean changed = false;
            if (s.getHeroVideoUrl() == null || s.getHeroVideoUrl().isBlank() || s.getHeroVideoUrl().contains("TrMbWc3s7DU")) {
                s.setHeroVideoUrl("https://www.youtube.com/watch?v=jPkBJY1KI_Q");
                changed = true;
            }
            if (s.getOfficeHours() == null || s.getOfficeHours().isBlank() || s.getOfficeHours().contains("â")) {
                s.setOfficeHours("Monday - Saturday, 9:00 AM - 7:00 PM");
                changed = true;
            }
            if (s.getMapEmbedUrl() == null || s.getMapEmbedUrl().isBlank()) {
                s.setMapEmbedUrl("https://maps.google.com/maps?q=Koregaon+Park+Pune,Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed");
                changed = true;
            }
            if (s.getAboutHeadline() == null || s.getAboutHeadline().isBlank()) {
                s.setAboutEyebrow("Our story");
                s.setAboutHeadline("Real estate, elevated by trust");
                s.setAboutSubtitle("We bring clarity, care and local knowledge to every property journey.");
                s.setAboutImage("https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&auto=format&fit=crop&q=85");
                s.setAboutSectionEyebrow("Who we are");
                s.setAboutSectionTitle("A better way to find a home");
                s.setAboutBody1("FLATWALE was built to make premium real estate simpler and more transparent. We combine carefully selected properties with advisors who take the time to understand your goals.");
                s.setAboutBody2("From a first apartment to a legacy villa, our approach stays personal, informed and honest.");
                s.setAboutStat1Value("200+");
                s.setAboutStat1Label("Properties");
                s.setAboutStat2Value("15+");
                s.setAboutStat2Label("Experts");
                s.setAboutStat3Value("12");
                s.setAboutStat3Label("Pune Localities");
                changed = true;
            }
            if (s.getThemePrimary() == null || s.getThemePrimary().isBlank()) {
                s.setThemePrimary("#10243a");
                s.setThemeAccent("#c8a66a");
                s.setThemeSurface("#f5f3ee");
                changed = true;
            }
            if (s.getAboutValuesTitle() == null || s.getAboutValuesTitle().isBlank()) {
                s.setAboutValuesEyebrow("Our values");
                s.setAboutValuesTitle("What guides every conversation");
                s.setAboutValue1Title("Transparency");
                s.setAboutValue1Desc("Clear information and honest guidance, always.");
                s.setAboutValue2Title("Care");
                s.setAboutValue2Desc("Every client and every decision receives personal attention.");
                s.setAboutValue3Title("Quality");
                s.setAboutValue3Desc("Only properties and advice that meet our standards.");
                changed = true;
            }
            if (s.getFaqsJson() == null || s.getFaqsJson().isBlank()) {
                s.setFaqsJson("[{\"question\":\"How do I schedule a property visit?\",\"answer\":\"Submit an enquiry with the property name, and our advisor will arrange a convenient visit.\"},{\"question\":\"Are the listed properties verified?\",\"answer\":\"Yes. Our team checks ownership details and key property information before listing.\"},{\"question\":\"Do you help with financing?\",\"answer\":\"We can connect you with trusted home-loan partners and explain available options.\"}]");
                changed = true;
            }
            if (s.getShowcaseTitle() == null || s.getShowcaseTitle().isBlank()) {
                s.setShowcaseImage("assets/brand-showcase-pune.jpg");
                s.setShowcaseEyebrow("Your Dream Home, Simplified");
                s.setShowcaseTitle("Best options for buying flats in Pune");
                s.setShowcaseDescription("Explore RERA-verified 1, 2 & 3 BHK residences from trusted developers in Pune's top neighbourhoods — backed by transparent pricing and direct advisor support.");
                s.setShowcasePrimaryBtn("View All Options");
                s.setShowcaseSecondaryBtn("Book a Site Visit");
                changed = true;
            }
            if (changed) siteSettingsRepository.save(s);
            return;
        }
        s = new SiteSettings();
        s.setId(1L);
        s.setWhatsappNumber("919876543210");
        s.setPhoneNumber("+91 98765 43210");
        s.setContactEmail("hello@flatwale.com");
        s.setOfficeAddress("Premium Realty House, Koregaon Park Annexe, Pune, Maharashtra");
        s.setOfficeHours("Monday - Saturday, 9:00 AM - 7:00 PM");
        s.setMapEmbedUrl("https://maps.google.com/maps?q=Koregaon+Park+Pune,Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed");
        s.setHeroEyebrow("Baner · Pashan · Balewadi · Kharadi");
        s.setHeroTitle("Find Your Perfect Home.");
        s.setHeroSubtitle("Discover RERA-verified luxury flats with transparent USPs, live video walkthroughs, and direct advisor support across Pune's finest neighbourhoods.");
        s.setHeroVideoUrl("https://www.youtube.com/watch?v=jPkBJY1KI_Q");
        s.setStatProperties("24+");
        s.setStatClients("98%");
        s.setStatYears("10+ Yrs");
        s.setAboutEyebrow("Our story");
        s.setAboutHeadline("Real estate, elevated by trust");
        s.setAboutSubtitle("We bring clarity, care and local knowledge to every property journey.");
        s.setAboutImage("https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&auto=format&fit=crop&q=85");
        s.setAboutSectionEyebrow("Who we are");
        s.setAboutSectionTitle("A better way to find a home");
        s.setAboutBody1("FLATWALE was built to make premium real estate simpler and more transparent. We combine carefully selected properties with advisors who take the time to understand your goals.");
        s.setAboutBody2("From a first apartment to a legacy villa, our approach stays personal, informed and honest.");
        s.setAboutStat1Value("200+");
        s.setAboutStat1Label("Properties");
        s.setAboutStat2Value("15+");
        s.setAboutStat2Label("Experts");
        s.setAboutStat3Value("12");
        s.setAboutStat3Label("Pune Localities");
        s.setAboutValuesEyebrow("Our values");
        s.setAboutValuesTitle("What guides every conversation");
        s.setAboutValue1Title("Transparency");
        s.setAboutValue1Desc("Clear information and honest guidance, always.");
        s.setAboutValue2Title("Care");
        s.setAboutValue2Desc("Every client and every decision receives personal attention.");
        s.setAboutValue3Title("Quality");
        s.setAboutValue3Desc("Only properties and advice that meet our standards.");
        s.setThemePrimary("#10243a");
        s.setThemeAccent("#c8a66a");
        s.setThemeSurface("#f5f3ee");
        s.setFaqsJson("[{\"question\":\"How do I schedule a property visit?\",\"answer\":\"Submit an enquiry with the property name, and our advisor will arrange a convenient visit.\"},{\"question\":\"Are the listed properties verified?\",\"answer\":\"Yes. Our team checks ownership details and key property information before listing.\"},{\"question\":\"Do you help with financing?\",\"answer\":\"We can connect you with trusted home-loan partners and explain available options.\"}]");
        s.setShowcaseImage("assets/brand-showcase-pune.jpg");
        s.setShowcaseEyebrow("Your Dream Home, Simplified");
        s.setShowcaseTitle("Best options for buying flats in Pune");
        s.setShowcaseDescription("Explore RERA-verified 1, 2 & 3 BHK residences from trusted developers in Pune's top neighbourhoods — backed by transparent pricing and direct advisor support.");
        s.setShowcasePrimaryBtn("View All Options");
        s.setShowcaseSecondaryBtn("Book a Site Visit");
        siteSettingsRepository.save(s);
    }
}
