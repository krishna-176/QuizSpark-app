package com.krishna.quizapp.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.krishna.quizapp.model.Quiz;

public interface QuizDao extends JpaRepository<Quiz,Integer> {

}
