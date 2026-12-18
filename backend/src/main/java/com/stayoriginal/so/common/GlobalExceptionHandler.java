package com.stayoriginal.so.common;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    public record ErrorBody(Instant timestamp, int status, String error, String message,
                            Map<String, String> fields) {}

    @ExceptionHandler(ApiException.class)
    public ResponseEntity<ErrorBody> handleApi(ApiException ex) {
        return ResponseEntity.status(ex.getStatus()).body(
                new ErrorBody(Instant.now(), ex.getStatus().value(), ex.getStatus().getReasonPhrase(), ex.getMessage(), null));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorBody> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fields = new LinkedHashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(f -> fields.put(f.getField(), f.getDefaultMessage()));
        return ResponseEntity.badRequest().body(
                new ErrorBody(Instant.now(), 400, "Bad Request", "Validation failed", fields));
    }

    @ExceptionHandler(org.springframework.http.converter.HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorBody> handleUnreadable(Exception ex) {
        return ResponseEntity.badRequest().body(
                new ErrorBody(Instant.now(), 400, "Bad Request", "Malformed request body", null));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorBody> handleOther(Exception ex) {
        // Framework errors (bad JSON, wrong method, unknown path...) keep their own 4xx status.
        if (ex instanceof org.springframework.web.ErrorResponse er) {
            int code = er.getStatusCode().value();
            return ResponseEntity.status(code).body(
                    new ErrorBody(Instant.now(), code, "Request error", "Request could not be processed", null));
        }
        // Do not leak internals to clients.
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(
                new ErrorBody(Instant.now(), 500, "Internal Server Error", "Something went wrong", null));
    }
}
