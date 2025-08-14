package com.crud.crud_cli_javac.repository;

import com.crud.crud_cli_javac.Task; // Import class Task to used it as model.
import org.springframework.data.jpa.repository.JpaRepository; // this import allows to bring an interface.
import java.util.List;

public interface TaskRepository extends JpaRepository<Task,Long>{

    // this method on the repository will order the SELECT of de list
    List<Task> findAllByOrderByIdAsc();

}
