package com.valis.controller;

import com.valis.model.Product;
import com.valis.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public List<Product> findAll(@RequestParam(required = false) Long categoryId,
                                 @RequestParam(required = false) String categorySlug) {
        if (categorySlug != null) {
            return productService.findByCategorySlug(categorySlug);
        }
        if (categoryId != null) {
            return productService.findByCategoryId(categoryId);
        }
        return productService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> findById(@PathVariable Long id) {
        return productService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
