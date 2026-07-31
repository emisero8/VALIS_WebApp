package com.valis.controller;

import com.valis.model.ProductVariant;
import com.valis.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequiredArgsConstructor
public class AdminVariantController {

    private final ProductService productService;

    @PostMapping("/api/admin/products/{productId}/variants")
    public ResponseEntity<ProductVariant> addVariant(@PathVariable Long productId,
                                                      @RequestBody Map<String, Object> body) {
        try {
            return ResponseEntity.ok(productService.addVariant(productId, body));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/api/admin/variants/{id}")
    public ResponseEntity<ProductVariant> updateVariant(@PathVariable Long id,
                                                         @RequestBody Map<String, Object> body) {
        try {
            return ResponseEntity.ok(productService.updateVariant(id, body));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/api/admin/variants/{id}")
    public ResponseEntity<Void> deleteVariant(@PathVariable Long id) {
        productService.deleteVariant(id);
        return ResponseEntity.noContent().build();
    }
}
