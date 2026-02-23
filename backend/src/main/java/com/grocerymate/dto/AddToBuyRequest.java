package com.grocerymate.dto;

public class AddToBuyRequest {
    private Long groceryItemId;
    private Integer quantity = 1;
    private String notes;

    public Long getGroceryItemId() { return groceryItemId; }
    public void setGroceryItemId(Long groceryItemId) { this.groceryItemId = groceryItemId; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
