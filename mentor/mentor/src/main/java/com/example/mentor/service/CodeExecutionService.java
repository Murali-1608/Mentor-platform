package com.example.mentor.service;

import com.example.mentor.dto.CodeExecutionRequest;
import org.springframework.stereotype.Service;

import java.io.*;

@Service
public class CodeExecutionService {

    public String execute(CodeExecutionRequest request) {

        try {
            if ("java".equalsIgnoreCase(request.getLanguage())) {
                return runJavaCode(request.getCode());
            } else if ("python".equalsIgnoreCase(request.getLanguage())) {
                return runPythonCode(request.getCode());
            } else {
                return "Unsupported language";
            }
        } catch (Exception e) {
            return "Error: " + e.getMessage();
        }
    }

    private String runJavaCode(String code) throws Exception {

        File file = new File("Main.java");
        try (FileWriter writer = new FileWriter(file)) {
            writer.write(code);
        }

        // Compile
        ProcessBuilder compileBuilder = new ProcessBuilder("javac", "Main.java");
        Process compileProcess = compileBuilder.start();
        compileProcess.waitFor();

        // Run
        ProcessBuilder runBuilder = new ProcessBuilder("java", "Main");
        Process runProcess = runBuilder.start();

        return getOutput(runProcess);
    }

    private String runPythonCode(String code) throws Exception {

        File file = new File("script.py");
        try (FileWriter writer = new FileWriter(file)) {
            writer.write(code);
        }

        ProcessBuilder runBuilder = new ProcessBuilder("python", "script.py");
        Process runProcess = runBuilder.start();

        return getOutput(runProcess);
    }

    // 🔥 COMMON OUTPUT HANDLER
    private String getOutput(Process process) throws Exception {

        BufferedReader reader = new BufferedReader(
                new InputStreamReader(process.getInputStream())
        );

        BufferedReader errorReader = new BufferedReader(
                new InputStreamReader(process.getErrorStream())
        );

        StringBuilder output = new StringBuilder();
        String line;

        while ((line = reader.readLine()) != null) {
            output.append(line).append("\n");
        }

        while ((line = errorReader.readLine()) != null) {
            output.append(line).append("\n");
        }

        return output.toString();
    }
}