package com.grocerymate.service;

import com.grocerymate.dto.CustomItemRequest;
import com.grocerymate.model.GroceryItem;
import com.grocerymate.repository.GroceryItemRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class GroceryItemService {

    private final GroceryItemRepository repository;

    public GroceryItemService(GroceryItemRepository repository) {
        this.repository = repository;
    }

    public List<GroceryItem> getAllItems() {
        return repository.findAll();
    }

    public List<GroceryItem> getItemsByCategory(String category) {
        return repository.findByCategory(category);
    }

    public List<GroceryItem> searchItems(String query) {
        return repository.findByNameContainingIgnoreCase(query);
    }

    public GroceryItem addCustomItem(CustomItemRequest request) {
        GroceryItem item = new GroceryItem();
        item.setName(request.getName());
        item.setCategory(request.getCategory());
        item.setDescription(request.getDescription());
        item.setIsCustom(true);
        return repository.save(item);
    }
}
