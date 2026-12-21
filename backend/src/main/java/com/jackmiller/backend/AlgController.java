package com.jackmiller.backend;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jackmiller.backend.Repo.AlgRepository;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;

@RestController
@CrossOrigin(origins = {"http://localhost:3000"})
@RequestMapping("/api")
public class AlgController {

    private final AlgRepository algRepo;
    private final AlgService algService;
    private final PythonExecutionService pythonService;

    public AlgController(AlgRepository algRepo, AlgService algService, PythonExecutionService pythonService) {
        this.algRepo = algRepo;
        this.algService = algService;
        this.pythonService = pythonService;
    }
    
    @GetMapping("/test")
    public String test() {
        return "test";
    }

    @PostMapping("/enter")
    public void enterAlgorithm(@RequestBody EnterAlgRequest request) {

        String contents = request.getContents();
        String name = request.getName();
        String desc = request.getDesc();

        // make sure contents arent nonsense i guess
        // check if it already exists in the db

        System.out.println(contents + name + desc);

        String id = GenerateId.generate(25);

        // enter alg into db as well w/ matching id

        algService.writeAlg(id,contents);

        // return a success/not success message

    }

    @GetMapping("/execute")
    public String executeAlgorithm(@RequestBody RunAlgRequest request) {

        String id = request.getId();
        Integer awayId = request.getAwayId();
        Integer homeId = request.getHomeId();
        //run it

        try {
            String output = pythonService.executeAlg(id,awayId,homeId);
            System.out.println(output);
        } catch (Exception e) {
            System.out.println(e);
        }
        
        //make sure it runs correctly, error if not. W/ correct type of error.

        return "0";
    }

    @DeleteMapping("/delete/id={id}")
    public void deleteAlgorithm(@PathVariable String id) {
        // delete an algorithm

        // check if it exists

        // delete if it does
    }

    @PutMapping("/update")
    public void updateAlgorithm(@RequestBody EnterAlgRequest request) {
        // update an existing algorithm

        // check if it exists

        // update w new info
    }

    
}
