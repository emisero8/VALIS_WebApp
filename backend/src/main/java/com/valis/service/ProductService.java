package com.valis.service;

import com.valis.model.Category;
import com.valis.model.Product;
import com.valis.model.ProductVariant;
import com.valis.repository.CategoryRepository;
import com.valis.repository.ProductRepository;
import com.valis.repository.ProductVariantRepository;
import com.valis.repository.ProductImageRepository;
import com.valis.model.ProductImage;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final ProductVariantRepository variantRepository;
    private final CategoryRepository categoryRepository;
    private final ProductImageRepository productImageRepository;

    // ── Public endpoints ─────────────────────────────────────────────

    public List<Product> findAll() {
        return productRepository.findByActiveTrue();
    }

    public Optional<Product> findById(Long id) {
        return productRepository.findById(id);
    }

    public List<Product> findByCategoryId(Long categoryId) {
        return productRepository.findByCategoryIdAndActiveTrue(categoryId);
    }

    public List<Product> findByCategorySlug(String slug) {
        return productRepository.findByCategorySlugAndActiveTrue(slug);
    }

    // ── Admin endpoints ───────────────────────────────────────────────

    public List<Product> findAllAdmin() {
        return productRepository.findAll();
    }

    @Transactional
    public Product create(Map<String, Object> body) {
        Product p = buildFromBody(new Product(), body);
        p.setSku(generateUniqueSku());
        return productRepository.save(p);
    }

    @Transactional
    public Product update(Long id, Map<String, Object> body) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + id));
        buildFromBody(p, body);
        return productRepository.save(p);
    }

    @Transactional
    public void delete(Long id) {
        productRepository.deleteById(id);
    }

    @Transactional
    public Product toggleActive(Long id) {
        Product p = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + id));
        p.setActive(!p.getActive());
        return productRepository.save(p);
    }

    // ── Variant management ────────────────────────────────────────────

    @Transactional
    public ProductVariant addVariant(Long productId, Map<String, Object> body) {
        Product p = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + productId));
        ProductVariant v = ProductVariant.builder()
                .product(p)
                .colorName((String) body.getOrDefault("colorName", ""))
                .colorHex((String) body.getOrDefault("colorHex", null))
                .stock(body.containsKey("stock") ? ((Number) body.get("stock")).intValue() : 0)
                .build();
        if (body.containsKey("imageUrl") && body.get("imageUrl") != null) {
            String imgUrl = (String) body.get("imageUrl");
            p.getImages().stream()
                .filter(img -> imgUrl.equals(img.getUrl()))
                .findFirst()
                .ifPresent(v::setImage);
        }
        return variantRepository.save(v);
    }

    @Transactional
    public ProductVariant updateVariant(Long variantId, Map<String, Object> body) {
        ProductVariant v = variantRepository.findById(variantId)
                .orElseThrow(() -> new RuntimeException("Variante no encontrada: " + variantId));
        if (body.containsKey("colorName")) v.setColorName((String) body.get("colorName"));
        if (body.containsKey("colorHex"))  v.setColorHex((String) body.get("colorHex"));
        if (body.containsKey("stock"))     v.setStock(((Number) body.get("stock")).intValue());
        
        if (body.containsKey("imageUrl")) {
            if (body.get("imageUrl") == null || ((String) body.get("imageUrl")).isEmpty()) {
                v.setImage(null);
            } else {
                String imgUrl = (String) body.get("imageUrl");
                v.getProduct().getImages().stream()
                    .filter(img -> imgUrl.equals(img.getUrl()))
                    .findFirst()
                    .ifPresent(v::setImage);
            }
        }
        
        return variantRepository.save(v);
    }

    @Transactional
    public void deleteVariant(Long variantId) {
        variantRepository.deleteById(variantId);
    }

    // ── Helper ────────────────────────────────────────────────────────

    private String generateUniqueSku() {
        java.util.Random rand = new java.util.Random();
        while (true) {
            int skuNum = 30000 + rand.nextInt(20001); // 30000 to 50000
            String sku = String.valueOf(skuNum);
            if (!productRepository.existsBySku(sku)) {
                return sku;
            }
        }
    }

    private Product buildFromBody(Product p, Map<String, Object> body) {
        if (body.containsKey("sku"))         p.setSku((String) body.get("sku"));
        if (body.containsKey("name"))        p.setName((String) body.get("name"));
        if (body.containsKey("subtitle"))    p.setSubtitle((String) body.get("subtitle"));
        if (body.containsKey("description")) p.setDescription((String) body.get("description"));
        if (body.containsKey("price"))       p.setPrice(new java.math.BigDecimal(body.get("price").toString()));
        if (body.containsKey("material"))    p.setMaterial((String) body.get("material"));
        if (body.containsKey("weight"))      p.setWeight((String) body.get("weight"));
        if (body.containsKey("capacity"))    p.setCapacity((String) body.get("capacity"));
        if (body.containsKey("dimensions"))  p.setDimensions((String) body.get("dimensions"));
        if (body.containsKey("hardware"))    p.setHardware((String) body.get("hardware"));
        if (body.containsKey("tag"))         p.setTag((String) body.get("tag"));
        if (body.containsKey("active"))      p.setActive((Boolean) body.get("active"));
        if (body.containsKey("categoryId") && body.get("categoryId") != null) {
            Long catId = ((Number) body.get("categoryId")).longValue();
            Category cat = categoryRepository.findById(catId).orElse(null);
            p.setCategory(cat);
        }
        
        if (body.containsKey("images")) {
            List<Map<String, Object>> inputImages = (List<Map<String, Object>>) body.get("images");
            if (p.getImages() == null) {
                p.setImages(new java.util.ArrayList<>());
            }
            
            // Map existing images by their URL (or ID) to preserve them
            Map<String, ProductImage> existingByUrl = new java.util.HashMap<>();
            for (ProductImage img : p.getImages()) {
                existingByUrl.put(img.getUrl(), img);
            }
            
            p.getImages().clear();
            
            if (inputImages != null) {
                for (Map<String, Object> imgData : inputImages) {
                    String url = (String) imgData.get("url");
                    if (existingByUrl.containsKey(url)) {
                        p.getImages().add(existingByUrl.get(url));
                    } else {
                        ProductImage img = new ProductImage();
                        img.setProduct(p);
                        img.setUrl(url);
                        p.getImages().add(img);
                    }
                }
            }
        }
        
        return p;
    }
}

