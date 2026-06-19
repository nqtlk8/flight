package com.project.flightbooking.service;
import com.project.flightbooking.dto.request.CreateUserRequest;
import com.project.flightbooking.dto.response.UserDto;
import java.util.List;

public interface UserService {
    List<UserDto> getAllUsers();
    UserDto createUser(CreateUserRequest request);
}
