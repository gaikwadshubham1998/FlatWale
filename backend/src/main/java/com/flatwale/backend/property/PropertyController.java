package com.flatwale.backend.property;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.flatwale.backend.content.ContentCacheService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/properties")
@CrossOrigin(originPatterns = "*")
public class PropertyController {

    private final PropertyService service;
    private final ContentCacheService cacheService;

    public PropertyController(PropertyService service, ContentCacheService cacheService) {
        this.service = service;
        this.cacheService = cacheService;
    }

    @GetMapping
    public List<Property> findAll() {
        return service.findAll();
    }

    @GetMapping("/locations")
    public List<String> getLocations() {
        java.util.Map<String, String> unique = new java.util.TreeMap<>(String.CASE_INSENSITIVE_ORDER);
        for (Property p : service.findAll()) {
            if (p.getArea() != null) {
                String trimmed = p.getArea().trim();
                if (!trimmed.isEmpty()) {
                    unique.putIfAbsent(trimmed, trimmed);
                }
            }
        }
        return new java.util.ArrayList<>(unique.values());
    }

    @GetMapping("/{id}")
    public Property findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Property create(@Valid @RequestBody PropertyRequest request) {
        Property created = service.create(request);
        cacheService.evict();
        return created;
    }

    @PutMapping("/{id}")
    public Property update(@PathVariable Long id, @Valid @RequestBody PropertyRequest request) {
        Property updated = service.update(id, request);
        cacheService.evict();
        return updated;
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
        cacheService.evict();
    }
}
