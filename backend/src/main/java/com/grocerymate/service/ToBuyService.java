package com.grocerymate.service;

import com.grocerymate.dto.AddToBuyRequest;
import com.grocerymate.dto.UpdateToBuyRequest;
import com.grocerymate.exception.DuplicateItemException;
import com.grocerymate.exception.ResourceNotFoundException;
import com.grocerymate.model.GroceryItem;
import com.grocerymate.model.ToBuyItem;
import com.grocerymate.repository.GroceryItemRepository;
import com.grocerymate.repository.ToBuyItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ToBuyService {

    private final ToBuyItemRepository toBuyRepository;
    private final GroceryItemRepository groceryItemRepository;

    public ToBuyService(ToBuyItemRepository toBuyRepository, GroceryItemRepository groceryItemRepository) {
        this.toBuyRepository = toBuyRepository;
        this.groceryItemRepository = groceryItemRepository;
    }

    public List<ToBuyItem> getToBuyList() {
        return toBuyRepository.findAll();
    }

    @Transactional
    public ToBuyItem addToBuyList(AddToBuyRequest request) {
        if (toBuyRepository.existsByGroceryItemId(request.getGroceryItemId())) {
            throw new DuplicateItemException("This item is already in your to-buy list");
        }

        GroceryItem groceryItem = groceryItemRepository.findById(request.getGroceryItemId())
                .orElseThrow(() -> new ResourceNotFoundException("Grocery item not found with id: " + request.getGroceryItemId()));

        ToBuyItem toBuyItem = new ToBuyItem();
        toBuyItem.setGroceryItem(groceryItem);
        toBuyItem.setQuantity(request.getQuantity() != null ? request.getQuantity() : 1);
        toBuyItem.setNotes(request.getNotes());
        return toBuyRepository.save(toBuyItem);
    }

    @Transactional
    public ToBuyItem updateToBuyItem(Long id, UpdateToBuyRequest request) {
        ToBuyItem toBuyItem = toBuyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("To-buy item not found with id: " + id));

        if (request.getQuantity() != null) {
            toBuyItem.setQuantity(request.getQuantity());
        }
        if (request.getNotes() != null) {
            toBuyItem.setNotes(request.getNotes());
        }
        return toBuyRepository.save(toBuyItem);
    }

    @Transactional
    public void removeToBuyItem(Long id) {
        if (!toBuyRepository.existsById(id)) {
            throw new ResourceNotFoundException("To-buy item not found with id: " + id);
        }
        toBuyRepository.deleteById(id);
    }
}
