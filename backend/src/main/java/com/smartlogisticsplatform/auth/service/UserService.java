package com.smartlogisticsplatform.auth.service;

import com.smartlogisticsplatform.auth.model.User;
import com.smartlogisticsplatform.auth.model.Role;
import com.smartlogisticsplatform.auth.repository.UserRepository;
import com.smartlogisticsplatform.auth.repository.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.HashSet;
import java.util.Optional;

@Service
public class UserService {
  @Autowired
  private UserRepository userRepository;
  @Autowired
  private RoleRepository roleRepository;
  @Autowired
  private PasswordEncoder passwordEncoder;

  public User registerUser(String username, String email, String password, String roleName) {
    User user = new User();
    user.setUsername(username);
    user.setEmail(email);
    user.setPasswordHash(passwordEncoder.encode(password));
    user.setStatus("ACTIVE");
    Role role = roleRepository.findByName(roleName).orElseThrow();
    user.setRoles(new HashSet<>() {
      {
        add(role);
      }
    });
    return userRepository.save(user);
  }

  public Optional<User> findByUsername(String username) {
    return userRepository.findByUsername(username);
  }

  public Optional<User> findByEmail(String email) {
    return userRepository.findByEmail(email);
  }
}
