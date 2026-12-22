package com.jackmiller.backend;

import java.util.Map;

public class RunAlgResponse {
    
    private boolean success;
    private Map<String,Object> results;
    private String output;
    private String error;

    public Map<String, Object> getResults() {
        return results;
    }
    public void setResults(Map<String, Object> results) {
        this.results = results;
    }
    public String getOutput() {
        return output;
    }
    public void setOutput(String output) {
        this.output = output;
    }
    public String getError() {
        return error;
    }
    public void setError(String error) {
        this.error = error;
    }
    public boolean isSuccess() {
        return success;
    }
    public void setSuccess(boolean success) {
        this.success = success;
    }

}
