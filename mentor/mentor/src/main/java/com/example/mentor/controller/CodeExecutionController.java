package com.example.mentor.controller;

import com.example.mentor.dto.CodeExecutionRequest;
import com.example.mentor.service.CodeExecutionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/code")
public class CodeExecutionController {

    @Autowired
    private CodeExecutionService service;

    @PostMapping("/run")
    public String runCode(@RequestBody CodeExecutionRequest request) {
        return service.execute(request);
    }
}