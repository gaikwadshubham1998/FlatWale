package com.flatwale.backend.content;

import java.util.Map;
import java.util.concurrent.atomic.AtomicReference;

import org.springframework.stereotype.Service;

@Service
public class ContentCacheService {

    private final AtomicReference<Map<String, Object>> bootstrapCache = new AtomicReference<>();

    public Map<String, Object> getBootstrap() {
        return bootstrapCache.get();
    }

    public void setBootstrap(Map<String, Object> payload) {
        bootstrapCache.set(payload);
    }

    public void evict() {
        bootstrapCache.set(null);
    }
}
