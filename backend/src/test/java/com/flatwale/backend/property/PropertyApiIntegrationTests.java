package com.flatwale.backend.property;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class PropertyApiIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PropertyRepository repository;

    @Test
    void createUpdateAndDeleteProperty() throws Exception {
        String request = """
            {
              "title":"API Test Property",
              "location":"Test, Pune",
              "area":"Test",
              "status":"Ready to Move",
              "bhk":"2 BHK",
              "price":"₹ 2 Cr",
              "value":2.0,
              "type":"Apartment",
              "beds":2,
              "baths":2,
              "sqft":1100,
              "carpetArea":858,
              "image":"assets/properties/apartment.jpg",
              "videoUrl":"https://www.youtube-nocookie.com/embed/TrMbWc3s7DU?rel=0",
              "tag":"Test",
              "possession":"Ready",
              "description":"API integration test property.",
              "amenities":["Gym"],
              "gallery":["assets/properties/apartment.jpg"]
            }
            """;

        mockMvc.perform(post("/api/properties")
                .with(httpBasic("admin","admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content(request))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.title").value("API Test Property"));

        Property created=repository.findAll().stream()
            .filter(property->property.getTitle().equals("API Test Property"))
            .findFirst()
            .orElseThrow();

        String update=request.replace("API Test Property","API Test Property Updated");
        mockMvc.perform(put("/api/properties/{id}",created.getId())
                .with(httpBasic("admin","admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content(update))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.title").value("API Test Property Updated"));

        mockMvc.perform(delete("/api/properties/{id}",created.getId())
                .with(httpBasic("admin","admin123")))
            .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/properties/{id}",created.getId()))
            .andExpect(status().isNotFound());
    }
}
