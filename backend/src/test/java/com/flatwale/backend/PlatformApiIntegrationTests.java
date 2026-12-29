package com.flatwale.backend;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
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
class PlatformApiIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void seededContentEndpointsArePublic() throws Exception {
        mockMvc.perform(get("/api/hero-slides"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].title").exists());

        mockMvc.perform(get("/api/testimonials"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].name").exists());

        mockMvc.perform(get("/api/partners?category=BUILDER"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].name").exists());

        mockMvc.perform(get("/api/articles"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].title").exists());

        mockMvc.perform(get("/api/settings"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.whatsappNumber").exists());
    }

    @Test
    void publicCanSubmitInquiryAndAdminCanManageIt() throws Exception {
        String payload = """
            {
              "name": "Priya Nair",
              "phone": "+91 9876543210",
              "email": "priya@example.com",
              "interest": "Book Site Visit",
              "propertyId": 1,
              "propertyTitle": "Skyline Penthouse",
              "preferredDate": "2026-05-10",
              "message": "Interested in a weekend visit."
            }
            """;

        mockMvc.perform(post("/api/inquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.status").value("NEW"))
            .andExpect(jsonPath("$.name").value("Priya Nair"));

        mockMvc.perform(get("/api/inquiries"))
            .andExpect(status().isUnauthorized());

        String response = mockMvc.perform(get("/api/inquiries")
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].name").value("Priya Nair"))
            .andReturn()
            .getResponse()
            .getContentAsString();

        // Extract first id
        String id = response.replaceAll(".*\"id\":(\\d+).*", "$1");

        mockMvc.perform(patch("/api/inquiries/{id}/status", id)
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"VISIT_SCHEDULED\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("VISIT_SCHEDULED"));

        mockMvc.perform(delete("/api/inquiries/{id}", id)
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isNoContent());
    }

    @Test
    void adminCanUpdateSiteSettings() throws Exception {
        String settings = """
            {
              "whatsappNumber": "919999999999",
              "phoneNumber": "+91 99999 99999",
              "contactEmail": "sales@flatwale.com",
              "officeAddress": "Baner, Pune",
              "heroEyebrow": "RERA Verified Flats",
              "heroTitle": "Your Dream Flat Awaits.",
              "heroSubtitle": "Updated from admin.",
              "statProperties": "50+",
              "statClients": "99%",
              "statYears": "12+ Yrs"
            }
            """;

        mockMvc.perform(put("/api/settings")
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content(settings))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.whatsappNumber").value("919999999999"));
    }
}
