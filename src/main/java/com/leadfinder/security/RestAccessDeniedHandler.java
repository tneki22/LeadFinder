package com.leadfinder.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class RestAccessDeniedHandler implements AccessDeniedHandler {

    private final ObjectMapper objectMapper;

    @Override
    public void handle(
            HttpServletRequest request,
            HttpServletResponse response,
            AccessDeniedException accessDeniedException
    ) throws IOException, ServletException {
        response.setStatus(HttpStatus.FORBIDDEN.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);

        String message = resolveMessage(request, accessDeniedException);
        objectMapper.writeValue(response.getOutputStream(), Map.of("error", message));
    }

    private String resolveMessage(HttpServletRequest request, AccessDeniedException ex) {
        String uri = request.getRequestURI();
        String method = request.getMethod();

        // Most common UX complaint: freelancer tries to create an order (POST /orders).
        if ("POST".equalsIgnoreCase(method) && ("/orders".equals(uri) || "/orders/".equals(uri))) {
            return "Разместить заказ может только заказчик (роль CUSTOMER).";
        }

        String raw = ex.getMessage();
        if (raw != null && !raw.isBlank() && !"Access Denied".equalsIgnoreCase(raw)) {
            return raw;
        }

        return "Недостаточно прав для выполнения операции.";
    }
}


