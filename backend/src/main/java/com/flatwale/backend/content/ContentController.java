package com.flatwale.backend.content;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.flatwale.backend.property.PropertyService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
@CrossOrigin(originPatterns = "*")
public class ContentController {

    private final HeroSlideRepository heroSlideRepository;
    private final TestimonialRepository testimonialRepository;
    private final PartnerRepository partnerRepository;
    private final ArticleRepository articleRepository;
    private final SiteSettingsRepository siteSettingsRepository;
    private final PropertyService propertyService;
    private final ContentCacheService cacheService;

    public ContentController(
        HeroSlideRepository heroSlideRepository,
        TestimonialRepository testimonialRepository,
        PartnerRepository partnerRepository,
        ArticleRepository articleRepository,
        SiteSettingsRepository siteSettingsRepository,
        PropertyService propertyService,
        ContentCacheService cacheService
    ) {
        this.heroSlideRepository = heroSlideRepository;
        this.testimonialRepository = testimonialRepository;
        this.partnerRepository = partnerRepository;
        this.articleRepository = articleRepository;
        this.siteSettingsRepository = siteSettingsRepository;
        this.propertyService = propertyService;
        this.cacheService = cacheService;
    }

    // --- Single-Call Fast Bootstrap (Cached in RAM) ---
    @GetMapping("/bootstrap")
    public Map<String, Object> getBootstrap() {
        Map<String, Object> cached = cacheService.getBootstrap();
        if (cached != null) {
            return cached;
        }
        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("properties", propertyService.findAll());
        payload.put("heroSlides", heroSlideRepository.findAll(Sort.by(Sort.Direction.ASC, "sortOrder", "id")));
        payload.put("testimonials", testimonialRepository.findAll(Sort.by(Sort.Direction.ASC, "id")));
        payload.put("partners", partnerRepository.findAll(Sort.by(Sort.Direction.ASC, "id")));
        payload.put("articles", articleRepository.findAll(Sort.by(Sort.Direction.ASC, "id")));
        payload.put("settings", getSettings());
        cacheService.setBootstrap(payload);
        return payload;
    }

    // --- Hero Slides ---
    @GetMapping("/hero-slides")
    public List<HeroSlide> getHeroSlides() {
        return heroSlideRepository.findAll(Sort.by(Sort.Direction.ASC, "sortOrder", "id"));
    }

    @PostMapping("/hero-slides")
    @ResponseStatus(HttpStatus.CREATED)
    public HeroSlide createHeroSlide(@Valid @RequestBody HeroSlide slide) {
        slide.setId(null);
        HeroSlide saved = heroSlideRepository.save(slide);
        cacheService.evict();
        return saved;
    }

    @PutMapping("/hero-slides/{id}")
    public HeroSlide updateHeroSlide(@PathVariable Long id, @Valid @RequestBody HeroSlide slide) {
        if (!heroSlideRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Hero slide not found: " + id);
        }
        slide.setId(id);
        HeroSlide saved = heroSlideRepository.save(slide);
        cacheService.evict();
        return saved;
    }

    @DeleteMapping("/hero-slides/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteHeroSlide(@PathVariable Long id) {
        if (!heroSlideRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Hero slide not found: " + id);
        }
        heroSlideRepository.deleteById(id);
        cacheService.evict();
    }

    // --- Testimonials ---
    @GetMapping("/testimonials")
    public List<Testimonial> getTestimonials(@RequestParam(required = false) Boolean activeOnly) {
        List<Testimonial> all = testimonialRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
        if (Boolean.TRUE.equals(activeOnly)) {
            return all.stream().filter(Testimonial::isActive).toList();
        }
        return all;
    }

    @PostMapping("/testimonials")
    @ResponseStatus(HttpStatus.CREATED)
    public Testimonial createTestimonial(@Valid @RequestBody Testimonial testimonial) {
        testimonial.setId(null);
        prepareTestimonial(testimonial);
        Testimonial saved = testimonialRepository.save(testimonial);
        cacheService.evict();
        return saved;
    }

    @PutMapping("/testimonials/{id}")
    public Testimonial updateTestimonial(@PathVariable Long id, @Valid @RequestBody Testimonial testimonial) {
        if (!testimonialRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Testimonial not found: " + id);
        }
        testimonial.setId(id);
        prepareTestimonial(testimonial);
        Testimonial saved = testimonialRepository.save(testimonial);
        cacheService.evict();
        return saved;
    }

    private void prepareTestimonial(Testimonial t) {
        String rawUrl = t.getVideoUrl() == null ? "" : t.getVideoUrl().trim();
        t.setVideoUrl(rawUrl);
        if (!rawUrl.isEmpty()) {
            String vid = extractYoutubeId(rawUrl);
            if (vid.isEmpty()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid YouTube video URL. Please use a valid YouTube, youtu.be, or Shorts link.");
            }
            t.setVideoId(vid);
            t.setEmbedUrl("https://www.youtube-nocookie.com/embed/" + vid + "?autoplay=1&rel=0&modestbranding=1&playsinline=1");
        } else {
            t.setVideoId(null);
            t.setEmbedUrl(null);
        }
    }

    private String extractYoutubeId(String url) {
        if (url == null) return "";
        String trimmed = url.trim();
        if (trimmed.matches("^[a-zA-Z0-9_-]{11}$")) return trimmed;
        java.util.regex.Matcher m = java.util.regex.Pattern
            .compile("(?:youtube\\.com/(?:watch\\?(?:.*&)?v=|embed/|shorts/|live/)|youtu\\.be/)([a-zA-Z0-9_-]{11})")
            .matcher(trimmed);
        return m.find() ? m.group(1) : "";
    }

    @DeleteMapping("/testimonials/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTestimonial(@PathVariable Long id) {
        if (!testimonialRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Testimonial not found: " + id);
        }
        testimonialRepository.deleteById(id);
        cacheService.evict();
    }

    // --- Partners (Builders & Banks) ---
    @GetMapping("/partners")
    public List<Partner> getPartners(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank()) {
            return partnerRepository.findByCategoryIgnoreCaseOrderByIdAsc(category);
        }
        return partnerRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    @PostMapping("/partners")
    @ResponseStatus(HttpStatus.CREATED)
    public Partner createPartner(@Valid @RequestBody Partner partner) {
        partner.setId(null);
        Partner saved = partnerRepository.save(partner);
        cacheService.evict();
        return saved;
    }

    @PutMapping("/partners/{id}")
    public Partner updatePartner(@PathVariable Long id, @Valid @RequestBody Partner partner) {
        if (!partnerRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Partner not found: " + id);
        }
        partner.setId(id);
        Partner saved = partnerRepository.save(partner);
        cacheService.evict();
        return saved;
    }

    @DeleteMapping("/partners/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletePartner(@PathVariable Long id) {
        if (!partnerRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Partner not found: " + id);
        }
        partnerRepository.deleteById(id);
        cacheService.evict();
    }

    // --- Articles (Blogs) ---
    @GetMapping("/articles")
    public List<Article> getArticles() {
        return articleRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
    }

    @GetMapping("/articles/{id}")
    public Article getArticle(@PathVariable Long id) {
        return articleRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Article not found: " + id));
    }

    @PostMapping("/articles")
    @ResponseStatus(HttpStatus.CREATED)
    public Article createArticle(@Valid @RequestBody Article article) {
        article.setId(null);
        Article saved = articleRepository.save(article);
        cacheService.evict();
        return saved;
    }

    @PutMapping("/articles/{id}")
    public Article updateArticle(@PathVariable Long id, @Valid @RequestBody Article article) {
        if (!articleRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Article not found: " + id);
        }
        article.setId(id);
        Article saved = articleRepository.save(article);
        cacheService.evict();
        return saved;
    }

    @DeleteMapping("/articles/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteArticle(@PathVariable Long id) {
        if (!articleRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Article not found: " + id);
        }
        articleRepository.deleteById(id);
        cacheService.evict();
    }

    // --- Site Settings ---
    @GetMapping("/settings")
    public SiteSettings getSettings() {
        return siteSettingsRepository.findById(1L).orElseGet(() -> {
            SiteSettings defaults = new SiteSettings();
            defaults.setId(1L);
            return defaults;
        });
    }

    @PutMapping("/settings")
    public SiteSettings updateSettings(@RequestBody SiteSettings settings) {
        settings.setId(1L);
        siteSettingsRepository.findById(1L).ifPresent(existing ->
            settings.setAdminPasswordHash(existing.getAdminPasswordHash())
        );
        SiteSettings saved = siteSettingsRepository.save(settings);
        cacheService.evict();
        return saved;
    }
}
