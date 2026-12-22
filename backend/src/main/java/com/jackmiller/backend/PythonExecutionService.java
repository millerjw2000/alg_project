package com.jackmiller.backend;

import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.file.Path;
import java.util.concurrent.TimeUnit;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service 
public class PythonExecutionService {
    
    private static final Path EVAL_DIR = Path.of("C:/Users/Jack/Desktop/algproj/alg_project/evaluator");

    public RunAlgResponse executeAlg(String filename, Integer awayId, Integer homeId) throws IOException, InterruptedException {

        filename = filename + ".txt";

        ProcessBuilder builder = new ProcessBuilder(
            "python",
                        "main.py",
                        filename,
                        String.valueOf(awayId),
                        String.valueOf(homeId)
                    );

        builder.directory(EVAL_DIR.toFile());
        builder.redirectErrorStream(true);
        Process process = builder.start();
        String jsonOutput = new String(process.getInputStream().readAllBytes());

        boolean finished = process.waitFor(60, TimeUnit.SECONDS);

        if (!finished) {
            process.destroyForcibly();
            throw new RuntimeException("Python script timed out.");
        }

        if (process.exitValue() != 0) {
            throw new RuntimeException("Python script execution failed: " + jsonOutput);
        }

        ObjectMapper mapper = new ObjectMapper();

        RunAlgResponse response = mapper.readValue(jsonOutput, RunAlgResponse.class);

        return response;
    }
}
