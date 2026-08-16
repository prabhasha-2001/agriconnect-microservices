package agriconnect.market.controller;

import java.util.Collections;

import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.when;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import agriconnect.market.service.MarketPriceService;

@WebMvcTest(MarketPriceController.class)
class MarketPriceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private MarketPriceService service;

    @Test
    void getAll_withoutApiKey_shouldStillReachController_becauseFilterIsNotLoadedInSliceTest() throws Exception {
        // Note: @WebMvcTest does not load the ApiKeyFilter (it's a plain @Component,
        // not part of the sliced context) so this test validates controller logic only.
        // Full API-key enforcement is covered by the integration test in the report (Phase 13).
        when(service.findAll()).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/market-prices"))
                .andExpect(status().isOk());
    }
}
