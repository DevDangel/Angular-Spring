package com.crud.crud_cli_javac.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**") // Apply for all routes
                        .allowedOrigins("http://localhost:4200") // Access angular
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS") // Method
                        .allowedHeaders("*") // Access header
                        .allowCredentials(true);
            }
        };
    }
}
