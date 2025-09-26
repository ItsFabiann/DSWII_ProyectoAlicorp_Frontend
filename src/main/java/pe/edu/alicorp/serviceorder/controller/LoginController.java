package pe.edu.alicorp.serviceorder.controller;  // Ajusta tu package

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class LoginController {

    @GetMapping("/login")
    public String login(Model model) {
        model.addAttribute("title", "Login - Alicorp Empleo");
        model.addAttribute("activePage", "login");
        return "login";  // Resuelve a templates/login.html
    }

    @PostMapping("/login")
    public String doLogin() {
        // Mock: Siempre éxito, redirige home (integra Security/DB después)
        return "redirect:/";
    }
}