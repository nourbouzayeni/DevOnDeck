package com.devondeck.backend.controller;
import com.devondeck.backend.dto.SignupRequest;
import com.devondeck.backend.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import com.devondeck.backend.dto.SigninRequest;
import com.devondeck.backend.dto.SigninResponse;
import com.devondeck.backend.entity.User;
import org.springframework.web.bind.annotation.CrossOrigin;


@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/auth")
public class AuthController 
{
    private final AuthService authService;
    public AuthController(AuthService authService) 
    {
        this.authService = authService;
    }

    // Inscription développeur
    @PostMapping("/register/developer")
    public ResponseEntity<?> registerDeveloper(@RequestBody SignupRequest request) 
        {
            authService.registerDeveloper(request);
            return ResponseEntity.ok(Map.of("message", "Inscription développeur réussie") );
        }
    // Inscription recruteur
    @PostMapping("/register/recruiter")
    public ResponseEntity<?> registerRecruiter(@RequestBody SignupRequest request) 
    {
        authService.registerRecruiter(request);
        return ResponseEntity.ok(Map.of("message", "Inscription recruteur réussie"));
    }


    // CONNEXION D'UN UTILISATEUR
    @PostMapping("/signin")
    public ResponseEntity<?> signin(@RequestBody SigninRequest request) {
        // Vérifier les identifiants avec AuthService
        User user = authService.login(
             request.getEmail(),
             request.getPassword()
    );
     // Préparer une réponse sans le mot de passe
     SigninResponse response = new SigninResponse(
         user.getId(),
         user.getFirstName(),
         user.getLastName(),
         user.getEmail(),
         user.getRole()
       
    );

   

    // Retourner les informations de l'utilisateur
    return ResponseEntity.ok(response);

    
}

}

