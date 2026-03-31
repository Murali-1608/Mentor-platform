package com.example.mentor.controller;

import com.example.mentor.entity.Message;
import org.springframework.messaging.handler.annotation.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;

    public ChatController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/chat/{sessionId}")
    public void sendMessage(
            @DestinationVariable String sessionId,
            @Payload Message message
    ) {

        System.out.println("🔥 MESSAGE RECEIVED: " + message.getMessage());

        // 🔥 FORCE SEND
        messagingTemplate.convertAndSend(
                "/topic/chat/" + sessionId,
                message
        );

        System.out.println("🔥 MESSAGE SENT TO TOPIC");
    }
}