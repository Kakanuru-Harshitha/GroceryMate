package com.grocerymate.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaForwardController {

    @RequestMapping(value = {"/", "/tobuy", "/add-item", "/search"})
    public String forward() {
        return "forward:/index.html";
    }
}
