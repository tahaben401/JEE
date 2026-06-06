package com.ensam.bibliotheque.exception;

import com.ensam.bibliotheque.dto.response.ApiResponse;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;

import static org.assertj.core.api.Assertions.assertThat;

class GlobalExceptionHandlerTest {

    private final GlobalExceptionHandler handler = new GlobalExceptionHandler();

    @Test
    void handleNotFound() {
        ResponseEntity<ApiResponse<Void>> response = handler.notFound(new ResourceNotFoundException("Not found"));
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
        assertThat(response.getBody().message()).isEqualTo("Not found");
    }

    @Test
    void handleBadRequest() {
        ResponseEntity<ApiResponse<Void>> response = handler.badRequest(new BadRequestException("Bad request"));
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST);
        assertThat(response.getBody().message()).isEqualTo("Bad request");
    }

    @Test
    void handleAccessDenied() {
        ResponseEntity<ApiResponse<Void>> response = handler.denied();
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.FORBIDDEN);
        assertThat(response.getBody().message()).isEqualTo("Access denied");
    }

    @Test
    void handleGeneralException() {
        ResponseEntity<ApiResponse<Void>> response = handler.general(new Exception("Some error"));
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.INTERNAL_SERVER_ERROR);
        assertThat(response.getBody().message()).contains("Some error");
    }
}
