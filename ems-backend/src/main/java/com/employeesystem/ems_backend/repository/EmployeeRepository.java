package com.employeesystem.ems_backend.repository;

import com.employeesystem.ems_backend.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    //    Employee findByFirstNameAndEmail(String firstname,String email);
    Employee findByEmail(String email);
}
