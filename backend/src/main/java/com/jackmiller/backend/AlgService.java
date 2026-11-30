package com.jackmiller.backend;

import java.nio.file.Path;
import java.nio.file.Paths;
import java.io.IOException;
import java.nio.file.Files;

import org.springframework.stereotype.Service;

@Service 
public class AlgService {
    
    private static final Path directory =
        Paths.get("alg_project", "evaluator", "alg_files")
              .toAbsolutePath()
              .normalize();

    public static String writeAlg(String id, String content) {
        
        try {
            Path fileName = directory.resolve(id + ".txt").normalize();

            if (!fileName.startsWith(directory)) {
                throw new IllegalArgumentException("Invalid algorithm ID");
            }

            Files.writeString(fileName,content);

            return fileName.toString();
        } catch (IOException e) {
            throw new RuntimeException("Failed to create algorithm file.", e);
        }
    }

}
