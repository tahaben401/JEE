package com.ensam.bibliotheque.exception;

public class BadRequestException extends RuntimeException {
    public BadRequestException(String message) { super(message); }
}
