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

    public String writeAlg(String id, String content) {
        try {
            Files.createDirectories(directory);

            Path filePath = getFilePath(id);

            if (Files.exists(filePath)) {
                throw new IllegalArgumentException("Algorithm file already exists.");
            }

            Files.writeString(filePath, content);

            return filePath.toString();

        } catch (IOException e) {
            throw new RuntimeException("Failed to create algorithm file.", e);
        }
    }

    public void updateAlg(String id, String content) {
        try {
            Path filePath = getFilePath(id);

            if (!Files.exists(filePath)) {
                throw new IllegalArgumentException("Algorithm file not found.");
            }

            Files.writeString(filePath, content);

        } catch (IOException e) {
            throw new RuntimeException("Failed to update algorithm file.", e);
        }
    }

    public String readAlg(String id) {
        try {
            Path filePath = getFilePath(id);

            return Files.readString(filePath);

        } catch (IOException e) {
            throw new RuntimeException("Failed to read algorithm file.", e);
        }
    }

    public void deleteAlg(String id) {
        try {
            Path filePath = getFilePath(id);

            Files.delete(filePath);

        } catch (IOException e) {
            throw new RuntimeException("Failed to delete algorithm file.", e);
        }
    }

    private Path getFilePath(String id) {
        Path filePath = directory.resolve(id + ".txt").normalize();

        if (!filePath.startsWith(directory)) {
            throw new IllegalArgumentException("Invalid algorithm ID.");
        }

        return filePath;
    }

}
