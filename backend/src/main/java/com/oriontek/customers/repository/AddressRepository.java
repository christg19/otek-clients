package com.oriontek.customers.repository;

import com.oriontek.customers.model.Address;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AddressRepository extends JpaRepository<Address, Long> {

    List<Address> findByCustomerIdAndActiveTrue(Long customerId);

    List<Address> findByCustomerId(Long customerId);
}
