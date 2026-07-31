package com.valis.repository;

import com.valis.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryIdAndActiveTrue(Long categoryId);
    List<Product> findByActiveTrue();
    List<Product> findByCategorySlugAndActiveTrue(String categorySlug);
    boolean existsBySku(String sku);
}
