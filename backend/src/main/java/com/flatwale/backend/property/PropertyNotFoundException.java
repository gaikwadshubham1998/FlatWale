package com.flatwale.backend.property;

public class PropertyNotFoundException extends RuntimeException {
    public PropertyNotFoundException(Long id) {
        super("Property not found: " + id);
    }
}
