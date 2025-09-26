package pe.edu.alicorp.serviceorder.controller;  // Tu package

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class RegisterController {

    @GetMapping("/register")
    public String register(Model model) {
        model.addAttribute("title", "Registro - Alicorp Empleo");
        model.addAttribute("activePage", "register");
        return "register";  // templates/register.html
    }

    @PostMapping("/register")
    public String doRegister() {
        // Mock: Siempre éxito (valida DB/email unique después)
        return "redirect:/";  // O a /login con msg "Registro exitoso"
    }
}