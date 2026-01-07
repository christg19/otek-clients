package com.oriontek.customers.dto;

import com.oriontek.customers.model.Customer.CustomerStatus;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class CustomerDTO {

    private Long id;

    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    @NotBlank(message = "ID number is required")
    @Size(min = 11, max = 11, message = "ID number must be 11 digits")
    private String idNumber;

    @Email(message = "Invalid email")
    private String email;

    private String phone;

    private CustomerStatus status;

    private Boolean active;
}
