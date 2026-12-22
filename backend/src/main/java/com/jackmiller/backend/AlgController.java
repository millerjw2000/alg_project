package com.jackmiller.backend;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RestController;

import com.jackmiller.backend.Repo.AlgRepository;
import com.jackmiller.backend.Model.Alg;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import java.time.LocalDateTime;

import org.springframework.security.core.Authentication;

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
    public void enterAlgorithm(@RequestBody EnterAlgRequest request, Authentication auth) {

        String contents = request.getContents();
        String name = request.getName();
        String desc = request.getDesc();

        String userId = (String) auth.getPrincipal();
        System.out.println(userId);
        // make sure contents arent nonsense i guess
        
        // check if it already exists in the db
        if (algRepo.nameExists(userId,name)) {
            throw new Error("name alr exists"); // improve this later lol
        }

        System.out.println(contents + name + desc);

        String id = GenerateId.generate(25);
        LocalDateTime now = LocalDateTime.now();

        // enter alg into db as well w/ matching id

        Alg alg = new Alg(
            id,
            userId,
            now,
            now,
            name,
            desc,
            contents
        );

        algRepo.enter(alg);
        System.out.println("Algorithm " + name + " " + id + " entered in the db");
        algService.writeAlg(id,contents);

        // return a success/not success message

    }

    @GetMapping("/execute") // TODO: CLEAN THIS ENTIRE ENDPOINT UP
    public String executeAlgorithm(@RequestBody RunAlgRequest request) {

        String id = request.getId();
        Integer awayId = request.getAwayId();
        Integer homeId = request.getHomeId();
        //run it
        String output = "0";

        try {
            output = pythonService.executeAlg(id,awayId,homeId);
            System.out.println(output);
        } catch (Exception e) {
            System.out.println(e);
        }
        
        //make sure it runs correctly, error if not. W/ correct type of error.

        return output;
    }

    @DeleteMapping("/delete/id={id}")
    public void deleteAlgorithm(@PathVariable String id, Authentication auth) {
        
        String userId = (String) auth.getPrincipal();
        // delete an algorithm

        // check if it exists
        if (!algRepo.idExists(userId,id)) {
            throw new Error("This alg doesn't exist or doesn't belong to this user!"); // yea improve this.
        }

        algService.deleteAlg(id);
        algRepo.delete(id);
        // make sure alg belongs to user who is trying to delete it

        // need to delete python file as well
        // delete if it does
    }

    @PutMapping("/update")
    public void updateAlgorithm(@RequestBody UpdateAlgRequest request, Authentication auth) {

        String userId = (String) auth.getPrincipal();
        String id = request.getId();
        String desc = request.getDesc();
        String contents = request.getContents();
        String name = request.getName();
        // update an existing algorithm
        if (!algRepo.idExists(userId,id)) {
            throw new Error("This alg doesn't exist or doesn't belong to this user!"); // yea improve this.
        }
        // check if it exists

        LocalDateTime now = LocalDateTime.now();

        Alg alg = new Alg(
            id,
            userId,
            null,
            now,
            name,
            desc,
            contents
        );

        algService.updateAlg(id, contents);
        algRepo.update(alg);

        // update w new info
        // make sure we update the python file as well
    }

    @GetMapping("/getAll")
    public AlgResponse getAll(Authentication auth) {
        
        String userId = (String) auth.getPrincipal();
        AlgResponse response = new AlgResponse();
        response.setAlgorithms(algRepo.getAll(userId));
        
        for (Alg a : response.getAlgorithms()) { // does it make sense to read all the file contents or just do it invidually when requested
            a.setContents(algService.readAlg(a.getId()));
        }

        return response;

    }

}
