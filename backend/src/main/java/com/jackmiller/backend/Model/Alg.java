package com.jackmiller.backend.Model;

import java.time.LocalDateTime;

public class Alg {
    
    private String id;
    private String userId;
    private LocalDateTime creationTime;
    private LocalDateTime lastUpdated;
    private String name;
    private String description;
    private String contents;

    public Alg(String id,String userId, LocalDateTime creationTime, LocalDateTime lastUpdated, String name, String description, String contents){
        this.id = id;
        this.userId = userId;
        this.creationTime = creationTime;
        this.lastUpdated = lastUpdated;
        this.name = name;
        this.description = description;
        this.contents = contents;
    }

    public Alg() {

    }

    public String getContents() {
        return contents;
    }

    public void setContents(String contents) {
        this.contents = contents;
    }

    public String getId() {
        return id;
    }
    public void setId(String id) {
        this.id = id;
    }
    public String getUserId() {
        return userId;
    }
    public void setUserId(String userId) {
        this.userId = userId;
    }
    public LocalDateTime getCreationTime() {
        return creationTime;
    }
    public void setCreationTime(LocalDateTime creationTime) {
        this.creationTime = creationTime;
    }
    public LocalDateTime getLastUpdated() {
        return lastUpdated;
    }
    public void setLastUpdated(LocalDateTime lastUpdated) {
        this.lastUpdated = lastUpdated;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    } 
    
}
