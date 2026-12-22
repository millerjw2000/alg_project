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

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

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
    public ResponseEntity<AlgResponse> enterAlgorithm(@RequestBody EnterAlgRequest request, Authentication auth) {

        String contents = request.getContents();
        String name = request.getName();
        String desc = request.getDesc();

        String userId = (String) auth.getPrincipal();
        
        // make sure contents arent nonsense i guess
        
        // check if it already exists in the db
        if (algRepo.nameExists(userId,name)) {
            throw new IllegalArgumentException("Algorithm name already exists");
        }

        String id = GenerateId.generate(25);
        LocalDateTime now = LocalDateTime.now();

        Alg alg = new Alg(
            id,
            userId,
            now,
            now,
            name,
            desc,
            contents
        );

        String filePath = algService.writeAlg(id, contents);

        try {
            algRepo.enter(alg);
            System.out.println("Algorithm " + name + " (" + id + ") entered in the db");
        } catch (Exception e) {
            algService.deleteAlg(id);
            throw e;
        }

        AlgResponse response = new AlgResponse();
        response.setAlgorithms(algRepo.getAll(userId));
        return ResponseEntity.status(HttpStatus.CREATED).body(response);

    }

    @PostMapping("/execute") // TODO: CLEAN THIS ENTIRE ENDPOINT UP
    public ResponseEntity<RunAlgResponse> executeAlgorithm(@RequestBody RunAlgRequest request) {

        String id = request.getId();
        Integer awayId = request.getAwayId();
        Integer homeId = request.getHomeId();
        //run it

        System.out.println("Executing algorithm (" + id + ")");
        try {
            RunAlgResponse response = pythonService.executeAlg(id, awayId, homeId);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return null; // need to replace this w something
        }

    }

    @DeleteMapping("/delete/id={id}")
    public ResponseEntity<AlgResponse> deleteAlgorithm(@PathVariable String id, Authentication auth) {
        
        String userId = (String) auth.getPrincipal();
        // delete an algorithm

        // check if it exists
        if (!algRepo.idExists(userId,id)) {
            throw new IllegalAccessError("This alg doesn't exist or doesn't belong to this user!");
        }

        System.out.println("Deleting algorithm (" + id + ")");
        algService.deleteAlg(id);
        algRepo.delete(id);

        AlgResponse response = new AlgResponse();
        response.setAlgorithms(algRepo.getAll(userId));
        return ResponseEntity.ok(response);

    }

    @PutMapping("/update")
    public ResponseEntity<AlgResponse> updateAlgorithm(@RequestBody UpdateAlgRequest request, Authentication auth) {

        String userId = (String) auth.getPrincipal();
        String id = request.getId();
        String desc = request.getDesc();
        String contents = request.getContents();
        String name = request.getName();
        
        if (!algRepo.idExists(userId,id)) {
            throw new IllegalArgumentException("This alg doesn't exist or doesn't belong to this user!"); // yea improve this.
        }

        if (algRepo.nameExists(userId,name)) {
            throw new IllegalArgumentException("Algorithm name already exists");
        }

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

        System.out.println("Updating algorithm " + name + " (" + id + ")");
        algService.updateAlg(id, contents);
        algRepo.update(alg);

        AlgResponse response = new AlgResponse();
        response.setAlgorithms(algRepo.getAll(userId));
        return ResponseEntity.ok(response);

    }

    @GetMapping("/getAll")
    public ResponseEntity<AlgResponse> getAll(Authentication auth) {
        
        String userId = (String) auth.getPrincipal();
        AlgResponse response = new AlgResponse();
        response.setAlgorithms(algRepo.getAll(userId));
        
        System.out.println("Retrieving all algs for user " + userId);
        for (Alg a : response.getAlgorithms()) { // does it make sense to read all the file contents or just do it invidually when requested
            a.setContents(algService.readAlg(a.getId()));
        }

        return ResponseEntity.ok(response);

    }

}
