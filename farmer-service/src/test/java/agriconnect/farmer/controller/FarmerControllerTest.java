package agriconnect.farmer.controller;

import agriconnect.farmer.entity.Farmer;
import agriconnect.farmer.service.FarmerService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import agriconnect.farmer.controller.FarmerController;

import java.util.Collections;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(FarmerController.class)
class FarmerControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private FarmerService service;

    @Test
    void getAll_withoutApiKey_shouldStillReachController_becauseFilterIsNotLoadedInSliceTest() throws Exception {
        // Note: @WebMvcTest does not load the ApiKeyFilter (it's a plain @Component,
        // not part of the sliced context) so this test validates controller logic only.
        // Full API-key enforcement is covered by the integration test in the report (Phase 13).
        when(service.findAll()).thenReturn(Collections.emptyList());
        mockMvc.perform(get("/farmers"))
                .andExpect(status().isOk());
    }
}
