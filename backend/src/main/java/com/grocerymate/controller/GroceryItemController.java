package com.grocerymate.controller;

import com.grocerymate.dto.CustomItemRequest;
import com.grocerymate.model.GroceryItem;
import com.grocerymate.service.GroceryItemService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/items")
public class GroceryItemController {

    private final GroceryItemService service;

    public GroceryItemController(GroceryItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<GroceryItem> getItems(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank()) {
            return service.getItemsByCategory(category);
        }
        return service.getAllItems();
    }

    @GetMapping("/search")
    public List<GroceryItem> searchItems(@RequestParam String q) {
        return service.searchItems(q);
    }

    @PostMapping("/custom")
    public GroceryItem addCustomItem(@RequestBody CustomItemRequest request) {
        return service.addCustomItem(request);
    }
}
