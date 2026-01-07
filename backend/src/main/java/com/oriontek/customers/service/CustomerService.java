package com.oriontek.customers.service;

import com.oriontek.customers.dto.CustomerDTO;
import com.oriontek.customers.exception.BadRequestException;
import com.oriontek.customers.exception.ResourceNotFoundException;
import com.oriontek.customers.model.Customer;
import com.oriontek.customers.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    public List<Customer> getAllCustomers() {
        return customerRepository.findByActiveTrue();
    }

    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + id));
    }

    @Transactional
    public Customer createCustomer(CustomerDTO dto) {
        if (customerRepository.existsByIdNumber(dto.getIdNumber())) {
            throw new BadRequestException("A customer already exists with ID number: " + dto.getIdNumber());
        }

        if (dto.getIdNumber() != null && !dto.getIdNumber().matches("\\d{11}")) {
            throw new BadRequestException("ID number must contain 11 digits");
        }

        Customer customer = new Customer();
        customer.setFirstName(dto.getFirstName());
        customer.setLastName(dto.getLastName());
        customer.setIdNumber(dto.getIdNumber());
        customer.setEmail(dto.getEmail());
        customer.setPhone(dto.getPhone());
        customer.setStatus(dto.getStatus() != null ? dto.getStatus() : Customer.CustomerStatus.ACTIVE);
        customer.setActive(true);

        return customerRepository.save(customer);
    }

    @Transactional
    public Customer updateCustomer(Long id, CustomerDTO dto) {
        Customer customer = getCustomerById(id);

        if (!customer.getIdNumber().equals(dto.getIdNumber()) &&
                customerRepository.existsByIdNumber(dto.getIdNumber())) {
            throw new BadRequestException("A customer already exists with ID number: " + dto.getIdNumber());
        }

        customer.setFirstName(dto.getFirstName());
        customer.setLastName(dto.getLastName());
        customer.setIdNumber(dto.getIdNumber());
        customer.setEmail(dto.getEmail());
        customer.setPhone(dto.getPhone());
        if (dto.getStatus() != null) {
            customer.setStatus(dto.getStatus());
        }

        return customerRepository.save(customer);
    }

    @Transactional
    public void deleteCustomer(Long id) {
        Customer customer = getCustomerById(id);
        customer.setActive(false);
        customerRepository.save(customer);
    }
}
