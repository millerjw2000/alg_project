package com.jackmiller.backend;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;

@RestController
@CrossOrigin(origins = {"http://localhost:3000"})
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

        // make sure contents arent nonsense i guess

        System.out.println(contents + name + desc);

        String id = GenerateId.generate(25);

        // enter alg into db as well w/ matching id

        AlgService.writeAlg(id,contents);

        // return a success/not success message

    }

    @GetMapping("/api/execute/id={id}")
    public String executeAlgorithm(@PathVariable String id) {

        // make sure we can find the file

        //run it

        //make sure it runs correctly, error if not. W/ correct type of error.

        return "0";
    }

    @DeleteMapping("/api/delete/id={id}")
    public void deleteAlgorithm(@PathVariable String id) {
        // delete an algorithm

        // check if it exists

        // delete if it does
    }

    @PutMapping("/api/update")
    public void updateAlgorithm(@RequestBody AlgRequest request) {
        // update an existing algorithm

        // check if it exists

        // update w new info
    }

    
}
