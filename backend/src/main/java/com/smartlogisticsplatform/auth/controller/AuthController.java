package com.smartlogisticsplatform.auth.controller;

import com.smartlogisticsplatform.auth.model.User;
import com.smartlogisticsplatform.auth.service.JwtService;
import com.smartlogisticsplatform.auth.service.UserService;
import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {
  @Autowired
  private AuthenticationManager authenticationManager;
  @Autowired
  private JwtService jwtService;
  @Autowired
  private UserService userService;

  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody LoginRequest request) {
    Authentication authentication = authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));
    SecurityContextHolder.getContext().setAuthentication(authentication);
    String token = jwtService.generateToken(request.getUsername(), new HashMap<>());
    Map<String, String> response = new HashMap<>();
    response.put("token", token);
    return ResponseEntity.ok(response);
  }

  @PostMapping("/register")
  public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
    User user = userService.registerUser(
        request.getUsername(),
        request.getEmail(),
        request.getPassword(),
        request.getRole());
    return ResponseEntity.ok(user);
  }

  @Data
  public static class LoginRequest {
    private String username;
    private String password;
  }

  @Data
  public static class RegisterRequest {
    private String username;
    private String email;
    private String password;
    private String role;
  }
}
