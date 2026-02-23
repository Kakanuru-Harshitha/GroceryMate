package com.grocerymate.repository;

import com.grocerymate.model.ToBuyItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ToBuyItemRepository extends JpaRepository<ToBuyItem, Long> {
    Optional<ToBuyItem> findByGroceryItemId(Long groceryItemId);
    boolean existsByGroceryItemId(Long groceryItemId);
}
