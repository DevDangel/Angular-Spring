import { TestBed } from '@angular/core/testing';

import { Task } from '../models/task';

describe('Task', () => {
  let task: Task;

  beforeEach(() => {
    task = {
      id: 1,
      title: 'Test title',
      description: 'Test description',
      completed: false
    };
  });

  it('should be created', () => {
    expect(task).toBeTruthy();
  });
});
