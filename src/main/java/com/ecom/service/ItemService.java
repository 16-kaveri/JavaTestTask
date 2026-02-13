package com.ecom.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.ecom.Model.Item;

@Service
public class ItemService {

	private List<Item> items = new ArrayList<>();
	private int currentId=1;
	
	  public Item addItem(Item item) {
	        item.setId(currentId++);
	        items.add(item);
	        return item;
	    }

	    public Item getItemById(int id) {
	        return items.stream()
	                .filter(item -> item.getId() == id)
	                .findFirst()
	                .orElse(null);
	    }
}
