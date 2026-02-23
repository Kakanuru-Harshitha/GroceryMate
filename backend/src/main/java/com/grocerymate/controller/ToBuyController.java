package com.grocerymate.controller;

import com.grocerymate.dto.AddToBuyRequest;
import com.grocerymate.dto.UpdateToBuyRequest;
import com.grocerymate.model.ToBuyItem;
import com.grocerymate.service.ToBuyService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tobuy")
public class ToBuyController {

    private final ToBuyService service;

    public ToBuyController(ToBuyService service) {
        this.service = service;
    }

    @GetMapping
    public List<Map<String, Object>> getToBuyList() {
        return service.getToBuyList().stream()
                .map(item -> Map.<String, Object>of(
                        "id", item.getId(),
                        "groceryItemId", item.getGroceryItem().getId(),
                        "name", item.getGroceryItem().getName(),
                        "category", item.getGroceryItem().getCategory(),
                        "quantity", item.getQuantity(),
                        "notes", item.getNotes() != null ? item.getNotes() : "",
                        "addedAt", item.getAddedAt().toString()
                ))
                .toList();
    }

    @PostMapping
    public Map<String, Object> addToBuyList(@RequestBody AddToBuyRequest request) {
        ToBuyItem item = service.addToBuyList(request);
        return Map.of(
                "id", item.getId(),
                "groceryItemId", item.getGroceryItem().getId(),
                "name", item.getGroceryItem().getName(),
                "category", item.getGroceryItem().getCategory(),
                "quantity", item.getQuantity(),
                "notes", item.getNotes() != null ? item.getNotes() : "",
                "addedAt", item.getAddedAt().toString()
        );
    }

    @PutMapping("/{id}")
    public Map<String, Object> updateToBuyItem(@PathVariable Long id, @RequestBody UpdateToBuyRequest request) {
        ToBuyItem item = service.updateToBuyItem(id, request);
        return Map.of(
                "id", item.getId(),
                "groceryItemId", item.getGroceryItem().getId(),
                "name", item.getGroceryItem().getName(),
                "category", item.getGroceryItem().getCategory(),
                "quantity", item.getQuantity(),
                "notes", item.getNotes() != null ? item.getNotes() : "",
                "addedAt", item.getAddedAt().toString()
        );
    }

    @DeleteMapping("/{id}")
    public void removeToBuyItem(@PathVariable Long id) {
        service.removeToBuyItem(id);
    }
}
