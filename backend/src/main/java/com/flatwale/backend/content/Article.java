package com.flatwale.backend.content;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "articles")
public class Article {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String category;

    @NotBlank
    private String title;

    @Column(length = 1000)
    private String image;

    private String readTime;

    @Column(length = 2000)
    private String intro;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "article_sections", joinColumns = @JoinColumn(name = "article_id"))
    @Column(name = "section_content", length = 4000)
    private List<String> sections = new ArrayList<>(); // Format: "Heading||Body"

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
    public String getReadTime() { return readTime; }
    public void setReadTime(String readTime) { this.readTime = readTime; }
    public String getIntro() { return intro; }
    public void setIntro(String intro) { this.intro = intro; }
    public List<String> getSections() { return sections; }
    public void setSections(List<String> sections) { this.sections = sections == null ? new ArrayList<>() : sections; }
}
