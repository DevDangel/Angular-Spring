package com.crud.crud_cli_javac.controller;

// import the model or class Entity
import com.crud.crud_cli_javac.Task;
import com.crud.crud_cli_javac.repository.TaskRepository; // implements TaskRepository
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/task") // mapping to model task
// this endpoint do to visit localhost/8080 response with json from database data
public class TaskController {
    /* this is the instance from repository. It is like
    TaskRepository task = new TaskRepository(); */
    private final TaskRepository taskRepository;

    // constructor
    public TaskController(TaskRepository taskRepository){
        this.taskRepository = taskRepository;
    }

    // This method do select * from for all rows into the tables from db.
    // View.
    @GetMapping
    public List<Task> getAllTask(){
        return taskRepository.findAllByOrderByIdAsc();
    }

    // Start to created methods and routes for view,create, update and delete.
    // Create.
    @PostMapping //        @RequestBody = json parse into object
    public Task createTask(@RequestBody Task task){
        return  taskRepository.save(task);
    }

    //Update
    @PutMapping("/{id}")//@PathVariable = take value from url example: task/42, so the method take 42 and parse into value for method.
    public ResponseEntity<Task> updateTask(@PathVariable Long id, @RequestBody
                                           Task updateTask){
        // this method search the ID validate an update
        return taskRepository.findById(id).map(
                task -> { // this task comes from the parameters in the method “createTask”.
                    task.setTitle(updateTask.getTitle()); // columns from a database fetched from entity
                    task.setDescription(updateTask.getDescription());
                    task.setCompleted(updateTask.isCompleted()); // boolean because "is”.
                    return ResponseEntity.ok(taskRepository.save(task)); // method ok() response http code : 200
                }
        ).orElse(ResponseEntity.notFound().build()); // not found response http code : 404

    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id){
        if (taskRepository.existsById(id)){ // If id from database exists so delete
            taskRepository.deleteById(id);
            return ResponseEntity.noContent().build(); // Return success but return nothing.
        }
        return ResponseEntity.notFound().build();
    }
    //----- THIS IS A OPTIONAL ----//
    // Search a task in specify
    @GetMapping("/{id}")
    public ResponseEntity<Task> getTaskById(@PathVariable Long id) {
        return taskRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

}
