package com.jackmiller.backend;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://frontend-alb-127162849.us-east-1.elb.amazonaws.com"})
public class AlgController {
    
    @GetMapping("/test")
    public String test() {
        return "test";
    }
    
}
