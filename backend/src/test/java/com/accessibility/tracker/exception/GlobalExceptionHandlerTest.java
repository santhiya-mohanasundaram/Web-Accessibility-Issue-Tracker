package com.accessibility.tracker.exception;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mock.web.MockHttpServletRequest;

import static org.junit.jupiter.api.Assertions.*;

class GlobalExceptionHandlerTest {

    private final GlobalExceptionHandler handler = new GlobalExceptionHandler();

    @Test
    void handleNotFound_returns404WithPath() {
        MockHttpServletRequest req = new MockHttpServletRequest("GET", "/api/v1/projects/999");
        ResponseEntity<ErrorResponse> res = handler.handleNotFound(new ResourceNotFoundException("Not found"), req);

        assertEquals(HttpStatus.NOT_FOUND, res.getStatusCode());
        assertNotNull(res.getBody());
        assertEquals("/api/v1/projects/999", res.getBody().getPath());
    }

    @Test
    void handleDuplicate_returns409() {
        MockHttpServletRequest req = new MockHttpServletRequest("POST", "/api/v1/websites");
        ResponseEntity<ErrorResponse> res = handler.handleDuplicate(new DuplicateResourceException("Duplicate"), req);
        assertEquals(HttpStatus.CONFLICT, res.getStatusCode());
    }
}
