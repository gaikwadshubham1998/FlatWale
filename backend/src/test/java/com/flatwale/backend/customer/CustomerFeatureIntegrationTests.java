package com.flatwale.backend.customer;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.httpBasic;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashSet;
import java.util.Set;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class CustomerFeatureIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Test
    void fullCustomerWishlistAdminSuggestionExportAndSecurityFlow() throws Exception {
        // 1. Authorization checks: unauthenticated customer & admin endpoints blocked
        mockMvc.perform(get("/api/customer/me"))
            .andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/admin/customers"))
            .andExpect(status().isUnauthorized());
        mockMvc.perform(get("/api/admin/customers/export"))
            .andExpect(status().isUnauthorized());

        // 2. Customer Registration
        String regPayload = """
            {
              "name": "Aarav Sharma",
              "mobile": "9876501234",
              "email": "aarav.sharma@example.com"
            }
            """;
        String regBody = mockMvc.perform(post("/api/customer/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(regPayload))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.status").value("authenticated"))
            .andExpect(jsonPath("$.token").isNotEmpty())
            .andExpect(jsonPath("$.customer.name").value("Aarav Sharma"))
            .andReturn()
            .getResponse()
            .getContentAsString();

        JsonNode regJson = objectMapper.readTree(regBody);
        String tokenA = regJson.get("token").asText();
        long customerId = regJson.get("customer").get("id").asLong();

        // Duplicate email or mobile must be rejected (409 Conflict)
        mockMvc.perform(post("/api/customer/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"name":"Other","mobile":"9999900000","email":"aarav.sharma@example.com"}
                    """))
            .andExpect(status().isConflict());

        mockMvc.perform(post("/api/customer/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"name":"Other","mobile":"9876501234","email":"other@example.com"}
                    """))
            .andExpect(status().isConflict());

        // Customer cannot access Admin endpoints
        mockMvc.perform(get("/api/admin/customers")
                .header("X-Customer-Token", tokenA))
            .andExpect(status().isForbidden());

        // 3. Login with existing customer
        String loginBody = mockMvc.perform(post("/api/customer/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"mobile":"9876501234","email":"aarav.sharma@example.com"}
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").isNotEmpty())
            .andReturn()
            .getResponse()
            .getContentAsString();
        String freshToken = objectMapper.readTree(loginBody).get("token").asText();

        // 4. Wishlist add, duplicate prevention, and remove
        mockMvc.perform(post("/api/customer/wishlist/1")
                .header("X-Customer-Token", freshToken))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.propertyId").value(1));

        // Adding same property again does not create duplicate
        mockMvc.perform(post("/api/customer/wishlist/1")
                .header("X-Customer-Token", freshToken))
            .andExpect(status().isCreated());

        mockMvc.perform(post("/api/customer/wishlist/2")
                .header("X-Customer-Token", freshToken))
            .andExpect(status().isCreated());

        mockMvc.perform(get("/api/customer/wishlist")
                .header("X-Customer-Token", freshToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(2)));

        mockMvc.perform(delete("/api/customer/wishlist/2")
                .header("X-Customer-Token", freshToken))
            .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/customer/wishlist")
                .header("X-Customer-Token", freshToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)));

        // 5. Book Site Visit inquiry associated with customer
        mockMvc.perform(post("/api/inquiries")
                .header("X-Customer-Token", freshToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "name": "Aarav Sharma",
                      "phone": "9876501234",
                      "email": "aarav.sharma@example.com",
                      "interest": "Book Site Visit",
                      "propertyId": 1,
                      "propertyTitle": "Property 1",
                      "preferredDate": "2027-01-15"
                    }
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.customerId").value(customerId));

        mockMvc.perform(get("/api/customer/inquiries")
                .header("X-Customer-Token", freshToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)));

        // 6. Admin search, view detail & wishlist activity, edit customer, suggest property
        mockMvc.perform(get("/api/admin/customers?q=9876501234")
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.items", hasSize(1)))
            .andExpect(jsonPath("$.items[0].email").value("aarav.sharma@example.com"));

        mockMvc.perform(put("/api/admin/customers/{id}", customerId)
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "name": "Aarav S. Sharma",
                      "mobile": "9876501234",
                      "email": "aarav.sharma@example.com",
                      "status": "ACTIVE",
                      "notes": "Looking for 3 BHK in Baner"
                    }
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Aarav S. Sharma"));

        mockMvc.perform(post("/api/admin/customers/{id}/suggestions", customerId)
                .with(httpBasic("admin", "admin123"))
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"propertyId": 3, "note": "Great Baner view"}
                    """))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.suggestedByAdmin").value("admin"));

        mockMvc.perform(get("/api/admin/customers/{id}", customerId)
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.wishlist", hasSize(1)))
            .andExpect(jsonPath("$.wishlistActivity", hasSize(3)))
            .andExpect(jsonPath("$.suggestions", hasSize(1)));

        // Customer sees suggestion
        mockMvc.perform(get("/api/customer/suggestions")
                .header("X-Customer-Token", freshToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$", hasSize(1)))
            .andExpect(jsonPath("$[0].suggestedByAdmin").value("admin"));

        // 7. Excel Export (.xlsx) verification
        byte[] xlsxBytes = mockMvc.perform(get("/api/admin/customers/export")
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isOk())
            .andExpect(header().string("Content-Disposition", containsString("flatwale-customers-backup-")))
            .andExpect(header().string("Content-Disposition", containsString(".xlsx")))
            .andReturn()
            .getResponse()
            .getContentAsByteArray();

        Set<String> entryNames = new HashSet<>();
        StringBuilder xmlContents = new StringBuilder();
        try (ZipInputStream zis = new ZipInputStream(new ByteArrayInputStream(xlsxBytes))) {
            ZipEntry entry;
            while ((entry = zis.getNextEntry()) != null) {
                entryNames.add(entry.getName());
                if (entry.getName().endsWith(".xml")) {
                    xmlContents.append(new String(zis.readAllBytes(), StandardCharsets.UTF_8));
                }
            }
        }
        assertTrue(entryNames.contains("xl/workbook.xml"));
        assertTrue(entryNames.contains("xl/worksheets/sheet1.xml"));
        assertTrue(entryNames.contains("xl/worksheets/sheet2.xml"));
        String allXml = xmlContents.toString();
        assertTrue(allXml.contains("Customers"));
        assertTrue(allXml.contains("Customer_Wishlists"));
        assertTrue(allXml.contains("Aarav S. Sharma"));

        // 8. Admin delete customer cascades cleanly
        mockMvc.perform(delete("/api/admin/customers/{id}", customerId)
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/admin/customers/{id}", customerId)
                .with(httpBasic("admin", "admin123")))
            .andExpect(status().isNotFound());
    }
}
