package com.oriontek.customers.service;

import com.oriontek.customers.dto.AddressDTO;
import com.oriontek.customers.exception.ResourceNotFoundException;
import com.oriontek.customers.model.Address;
import com.oriontek.customers.model.Customer;
import com.oriontek.customers.repository.AddressRepository;
import com.oriontek.customers.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AddressService {

    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private CustomerRepository customerRepository;

    public List<Address> getAddressesByCustomer(Long customerId) {
        return addressRepository.findByCustomerIdAndActiveTrue(customerId);
    }

    public Address getAddressById(Long id) {
        return addressRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Address not found with id: " + id));
    }

    @Transactional
    public Address createAddress(AddressDTO dto) {
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + dto.getCustomerId()));

        Address address = new Address();
        address.setLabel(dto.getLabel());
        address.setStreet(dto.getStreet());
        address.setCity(dto.getCity());
        address.setProvince(dto.getProvince());
        address.setSector(dto.getSector());
        address.setPostalCode(dto.getPostalCode());
        address.setCountry(dto.getCountry() != null ? dto.getCountry() : "DO");
        address.setReference(dto.getReference());
        address.setIsPrimary(dto.getIsPrimary() != null ? dto.getIsPrimary() : false);
        address.setActive(true);
        address.setCustomer(customer);

        return addressRepository.save(address);
    }

    @Transactional
    public Address updateAddress(Long id, AddressDTO dto) {
        Address address = getAddressById(id);

        address.setLabel(dto.getLabel());
        address.setStreet(dto.getStreet());
        address.setCity(dto.getCity());
        address.setProvince(dto.getProvince());
        address.setSector(dto.getSector());
        address.setPostalCode(dto.getPostalCode());
        address.setCountry(dto.getCountry());
        address.setReference(dto.getReference());
        address.setIsPrimary(dto.getIsPrimary());

        return addressRepository.save(address);
    }

    @Transactional
    public void deleteAddress(Long id) {
        Address address = getAddressById(id);
        address.setActive(false);
        addressRepository.save(address);
    }
}
