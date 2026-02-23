package com.grocerymate.repository;

import com.grocerymate.model.GroceryItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GroceryItemRepository extends JpaRepository<GroceryItem, Long> {
    List<GroceryItem> findByCategory(String category);
    List<GroceryItem> findByNameContainingIgnoreCase(String query);
}
