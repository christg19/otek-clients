package com.oriontek.customers.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class AddressDTO {

    private Long id;

    private String label;

    @NotBlank(message = "Street is required")
    private String street;

    @NotBlank(message = "City is required")
    private String city;

    private String province;

    private String sector;

    private String postalCode;

    private String country;

    private String reference;

    private Boolean isPrimary;

    private Boolean active;

    @NotNull(message = "Customer ID is required")
    private Long customerId;
}
