package pe.edu.alicorp.serviceorder.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("title", "Inicio - Alicorp Empleo");
        model.addAttribute("activePage", "home");  // Para nav active en layout
        return "home";  // Solo home.html
    }

    // Eliminados: /login, /register, /empleos, etc. – Manejan en controllers dedicados
}