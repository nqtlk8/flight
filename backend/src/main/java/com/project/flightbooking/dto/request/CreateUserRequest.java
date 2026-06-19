package com.project.flightbooking.dto.request;
import lombok.Data;

import com.project.flightbooking.entity.Role;

public class CreateUserRequest {
    private String username;
    private String password;
    private String email;
    private Role role;

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
}
