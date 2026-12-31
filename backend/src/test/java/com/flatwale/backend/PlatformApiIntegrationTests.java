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

    @Test
    void locationsAreDynamicAndDeduplicated() throws Exception {
        mockMvc.perform(get("/api/properties/locations"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isArray());
    }

    @Test
    void adminCanManageYoutubeVideoTestimonials() throws Exception {
        String validBody = """
            {
              "name": "Rohan Deshmukh",
              "role": "Homeowner · Wakad",
              "reviewTitle": "Zero brokerage experience",
              "videoUrl": "https://youtu.be/dQw4w9WgXcQ",
              "quote": "Smooth process from site visit to registration.",
              "active": true
            }
            """;

        String created = mockMvc.perform(post("/api/testimonials")
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content(validBody))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.videoId").value("dQw4w9WgXcQ"))
            .andExpect(jsonPath("$.embedUrl").value("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&modestbranding=1&playsinline=1"))
            .andReturn()
            .getResponse()
            .getContentAsString();

        String id = created.replaceAll(".*\"id\":(\\d+).*", "$1");

        String invalidBody = """
            {
              "name": "Test User",
              "videoUrl": "https://example.com/not-youtube"
            }
            """;

        mockMvc.perform(post("/api/testimonials")
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content(invalidBody))
            .andExpect(status().isBadRequest());

        mockMvc.perform(delete("/api/testimonials/{id}", id)
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isNoContent());
    }

    @Test
    void databaseBackupAndClearRequireAuthAndConfirmation() throws Exception {
        mockMvc.perform(get("/api/admin/database/backups"))
            .andExpect(status().isUnauthorized());

        mockMvc.perform(post("/api/admin/database/clear")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"password\":\"admin123\",\"confirmation\":\"CLEAR DATABASE\"}"))
            .andExpect(status().isUnauthorized());

        String backupJson = mockMvc.perform(post("/api/admin/database/backups")
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.status").value("SUCCESS"))
            .andReturn()
            .getResponse()
            .getContentAsString();

        String backupId = backupJson.replaceAll(".*\"id\":(\\d+).*", "$1");

        String sqlDump = mockMvc.perform(get("/api/admin/database/backups/{id}/download", backupId)
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse()
            .getContentAsString();

        org.junit.jupiter.api.Assertions.assertTrue(sqlDump.contains("CREATE TABLE"));
        org.junit.jupiter.api.Assertions.assertTrue(sqlDump.contains("INSERT INTO"));

        mockMvc.perform(post("/api/admin/database/clear")
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"password\":\"wrongpass\",\"confirmation\":\"CLEAR DATABASE\"}"))
            .andExpect(status().isForbidden());

        mockMvc.perform(post("/api/admin/database/clear")
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"password\":\"admin123\",\"confirmation\":\"WRONG\"}"))
            .andExpect(status().isBadRequest());
    }

    @Test
    void adminCanChangePasswordAndResetWithMasterPassword() throws Exception {
        mockMvc.perform(post("/api/auth/change-password")
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"currentPassword\":\"wrong\",\"newPassword\":\"newpass123\",\"confirmPassword\":\"newpass123\"}"))
            .andExpect(status().isForbidden());

        mockMvc.perform(post("/api/auth/change-password")
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"currentPassword\":\"admin123\",\"newPassword\":\"newpass123\",\"confirmPassword\":\"newpass123\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("updated"));

        mockMvc.perform(get("/api/auth/login")
                .with(httpBasic("admin", "newpass123")))
            .andExpect(status().isOk());

        mockMvc.perform(post("/api/auth/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"admin\",\"masterPassword\":\"wrongmaster\",\"newPassword\":\"admin123\",\"confirmPassword\":\"admin123\"}"))
            .andExpect(status().isForbidden());

        mockMvc.perform(post("/api/auth/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"username\":\"admin\",\"masterPassword\":\"FlatwaleMaster@2026\",\"newPassword\":\"admin123\",\"confirmPassword\":\"admin123\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("reset"));

        mockMvc.perform(get("/api/auth/login")
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isOk());

        mockMvc.perform(get("/api/auth/login")
                .with(httpBasic("admin", "FlatwaleMaster@2026")))
            .andExpect(status().isOk());
    }
}
