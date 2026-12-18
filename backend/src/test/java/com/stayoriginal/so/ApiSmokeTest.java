package com.stayoriginal.so;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class ApiSmokeTest {

    @Autowired
    MockMvc mvc;

    @Test
    void venturesArePublic() throws Exception {
        mvc.perform(get("/api/v1/ventures"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(10))
                .andExpect(jsonPath("$[0].slug").value("so-tech"));
    }

    @Test
    void farmingCatalogueIsPublic() throws Exception {
        mvc.perform(get("/api/v1/farming/products")).andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(4));
        mvc.perform(get("/api/v1/farming/categories")).andExpect(status().isOk());
    }

    @Test
    void unknownBatchIs404() throws Exception {
        mvc.perform(get("/api/v1/farming/batches/NOPE/public-traceability")).andExpect(status().isNotFound());
    }

    @Test
    void partnerEndpointsRequireAuth() throws Exception {
        mvc.perform(get("/api/v1/farming/partners/me")).andExpect(status().isUnauthorized());
        mvc.perform(post("/api/v1/farming/partner-applications").contentType(MediaType.APPLICATION_JSON)
                .content("{}")).andExpect(status().isUnauthorized());
    }

    @Test
    void anonymousWholesaleEnquiry() throws Exception {
        mvc.perform(post("/api/v1/farming/wholesale-enquiries").contentType(MediaType.APPLICATION_JSON).content("""
                {"contactName":"Buyer","contactEmail":"b@example.com","product":"Eggs",
                 "estimatedVolume":"200 trays","frequency":"Weekly","deliveryLocation":"Pretoria"}"""))
                .andExpect(status().isCreated());
    }

    @Test
    void meRequiresAuth() throws Exception {
        mvc.perform(get("/api/v1/me")).andExpect(status().isUnauthorized());
    }

    @Test
    void adminRequiresRole() throws Exception {
        mvc.perform(get("/api/v1/admin/enquiries")).andExpect(status().isUnauthorized());
    }

    @Test
    void anonymousCanSubmitEnquiry() throws Exception {
        mvc.perform(post("/api/v1/enquiries").contentType(MediaType.APPLICATION_JSON).content("""
                {"ventureSlug":"so-tech","contactName":"Test","contactEmail":"t@example.com",
                 "message":"I would like a website quote please."}"""))
                .andExpect(status().isCreated());
    }

    @Test
    void registerLoginAndBudgetFlow() throws Exception {
        String reg = mvc.perform(post("/api/v1/auth/register").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"flow@example.com\",\"password\":\"a-long-password-1\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        String token = com.jayway.jsonpath.JsonPath.read(reg, "$.accessToken");

        mvc.perform(get("/api/v1/me").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("flow@example.com"));

        mvc.perform(post("/api/v1/budgets").header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"December\",\"periodStart\":\"2026-12-01\",\"periodEnd\":\"2026-12-31\"}"))
                .andExpect(status().isCreated());

        mvc.perform(get("/api/v1/finance/summary").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.net").value(0));
    }
}
