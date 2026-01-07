package com.oriontek.customers.repository;

import com.oriontek.customers.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Optional<Customer> findByIdNumber(String idNumber);

    List<Customer> findByActiveTrue();

    boolean existsByIdNumber(String idNumber);
}
