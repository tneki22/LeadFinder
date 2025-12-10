package com.leadfinder.repository;

import com.leadfinder.entity.Order;
import com.leadfinder.entity.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByStatus(OrderStatus status);
    List<Order> findByCustomerId(Long customerId);
    
    List<Order> findByProfessionIdAndStatus(Long professionId, OrderStatus status);

    @Query("SELECT o FROM Order o " +
           "JOIN o.tags t " +
           "WHERE o.status = 'PUBLISHED' " +
           "AND o.profession.id = :professionId " +
           "AND t.id IN :tagIds " +
           "GROUP BY o " +
           "ORDER BY COUNT(t) DESC, o.createdAt DESC")
    List<Order> findRecommendedOrders(@Param("professionId") Long professionId, @Param("tagIds") List<Long> tagIds);
}

