package com.jackmiller.backend;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;

@RestController
@CrossOrigin(origins = {"http://localhost:3000", "http://frontend-alb-127162849.us-east-1.elb.amazonaws.com"})
public class AlgController {
    
    @GetMapping("/api/test")
    public String test() {
        return "test";
    }

    @PostMapping("/api/enter")
    public void enterAlgorithm(@RequestBody AlgRequest request) {

        String contents = request.getContents();
        String name = request.getName();
        String desc = request.getDesc();

        System.out.println(contents + name + desc);

        String id = GenerateId.generate(25);

        // enter alg into db as well w/ matching id

        AlgService.writeAlg(id,contents);

    }

    
}
