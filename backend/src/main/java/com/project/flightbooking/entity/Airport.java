package com.project.flightbooking.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "airports")
public class Airport {
    @Id
    @Column(length = 10)
    private String code;
    
    private String name;

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
