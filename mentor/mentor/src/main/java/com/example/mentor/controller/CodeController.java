package com.example.mentor.controller;

import com.example.mentor.entity.CodeUpdate;
import org.springframework.messaging.handler.annotation.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class CodeController {

    private final SimpMessagingTemplate messagingTemplate;

    public CodeController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/code/{sessionId}")
    public void syncCode(
            @DestinationVariable String sessionId,
            @Payload CodeUpdate codeUpdate
    ) {

        messagingTemplate.convertAndSend(
                "/topic/code/" + sessionId,
                codeUpdate
        );
    }
}